import { describe, expect, it } from 'vitest';
import { AVATAR_PAR_DEFAUT } from './avatar';
import { ajouterMembre, creerFoyer, marquerFait, reglerSoin, tachesATrier, trierTache } from './foyer';
import { candidates, estSoinDeBase } from './prochaineAction';
import type { Foyer, Membre } from './types';

const MAINTENANT = new Date(2026, 11, 26, 10).getTime();
const membre = (id: string): Membre => ({ id, prenom: id, langue: 'fr', estAidant: id === 'a', avatar: AVATAR_PAR_DEFAUT, nomRikki: 'Rikki' });
const foyer = () => ajouterMembre(creerFoyer(membre('a'), MAINTENANT), membre('b'));
const proposees = (f: Foyer, id: string) => candidates(f, id, 'pleine', MAINTENANT, { ignorerEcheance: true }).map((c) => c.tache.id);
const tache = (f: Foyer, id: string) => f.taches.find((t) => t.id === id)!;

describe('soins de base (ADR 0028)', () => {
  it('ne sont proposés à personne par défaut', () => {
    expect(candidates(foyer(), 'a', 'pleine', MAINTENANT).some((c) => estSoinDeBase(c.tache))).toBe(false);
  });

  it("sont activés par un membre pour lui seul", () => {
    const f = reglerSoin(foyer(), 'ft-dents', 'a', true);
    expect(proposees(f, 'a')).toContain('ft-dents');
    expect(proposees(f, 'b')).not.toContain('ft-dents');
  });

  it('gardent la date de dernière fois quand on les désactive puis réactive', () => {
    let f = reglerSoin(foyer(), 'ft-eau', 'a', true);
    f = marquerFait(f, 'ft-eau', 'a', MAINTENANT).foyer;
    f = reglerSoin(f, 'ft-eau', 'a', false);
    expect(proposees(f, 'a')).not.toContain('ft-eau');
    f = reglerSoin(f, 'ft-eau', 'a', true);
    expect(tache(f, 'ft-eau').avancement.a).toEqual({ etape: 0, derniereFois: MAINTENANT });
  });

  it('restent actifs pour un membre qui les faisait déjà', () => {
    const f = marquerFait(foyer(), 'ft-dents', 'b', MAINTENANT).foyer;
    expect(proposees(f, 'b')).toContain('ft-dents');
    expect(proposees(f, 'a')).not.toContain('ft-dents');
  });
});

describe('tri', () => {
  it('ne contient aucun soin de base', () => {
    expect(tachesATrier(foyer()).some((t) => t.domaine === 'soins')).toBe(false);
  });

  it('reprend là où on s’est arrêté', () => {
    const [premiere, deuxieme] = tachesATrier(foyer());
    const f = trierTache(foyer(), premiere.id, { garder: false });
    expect(tachesATrier(f)[0].id).toBe(deuxieme.id);
    expect(tache(f, premiere.id).ecartee).toBe(true);
    expect(tachesATrier(f, true)).toHaveLength(tachesATrier(foyer()).length);
  });

  it('garde la tâche avec sa fréquence et « pour qui »', () => {
    const portee = { type: 'membre', membreId: 'a' } as const;
    const f = trierTache(foyer(), 'ft-poubelles', { garder: true, frequence: 'quotidienne', portee });
    expect(tache(f, 'ft-poubelles')).toMatchObject({ frequence: 'quotidienne', portee, ecartee: false, triee: true });
    expect(proposees(f, 'b')).not.toContain('ft-poubelles');
  });

  it('oublie le jour d’échéance seulement si la fréquence change', () => {
    const base = foyer();
    const f = { ...base, taches: base.taches.map((t) => (t.id === 'ft-poubelles' ? { ...t, jourEcheance: 2 } : t)) };
    const portee = { type: 'commun' } as const;
    expect(tache(trierTache(f, 'ft-poubelles', { garder: true, frequence: 'hebdomadaire', portee }), 'ft-poubelles').jourEcheance).toBe(2);
    expect(tache(trierTache(f, 'ft-poubelles', { garder: true, frequence: 'mensuelle', portee }), 'ft-poubelles').jourEcheance).toBeUndefined();
  });
});
