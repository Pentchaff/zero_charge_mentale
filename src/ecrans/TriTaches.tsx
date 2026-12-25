// Le tri : l'aidant passe les tâches du foyer type en revue, une par une,
// pour les adapter à son foyer. Chaque réponse est enregistrée aussitôt : on
// peut s'arrêter n'importe quand et reprendre là où l'on en était.

import { useState } from 'react';
import { enregistrerTache, tachesATrier, trierTache } from '../domaine/foyer';
import type { Frequence, Portee, Tache } from '../domaine/types';
import { useFoyer } from '../etat/contexte';
import { texteDans, type Cle } from '../i18n';
import { Puces } from '../ui/commun';
import { EditeurTache } from './EditeurTache';

const FREQUENCES: Frequence[] = ['quotidienne', 'hebdomadaire', 'mensuelle'];

export function TriTaches({ onFin }: { onFin(): void }) {
  const { foyer, t } = useFoyer();
  // La file est figée à l'ouverture : répondre ne fait pas bouger les suivantes.
  const [file] = useState(() => {
    const restantes = tachesATrier(foyer);
    return (restantes.length ? restantes : tachesATrier(foyer, true)).map((x) => x.id);
  });
  const [index, setIndex] = useState(0);
  const tache = foyer.taches.find((x) => x.id === file[index]);

  if (!tache) {
    return (
      <div className="ecran ecran-taches">
        <div className="carte carte-repos">
          <p className="carte-repos-titre">{t('tri.fini')}</p>
          <p>{t('tri.finiAide')}</p>
          <button type="button" className="bouton bouton--principal bouton--large" onClick={onFin}>
            {t('commun.fermer')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <CarteTri
      key={tache.id}
      tache={tache}
      avance={index / file.length}
      onSuivante={() => setIndex((i) => i + 1)}
      onPrecedente={index > 0 ? () => setIndex((i) => i - 1) : undefined}
      onArreter={onFin}
    />
  );
}

interface Props {
  tache: Tache;
  /** Part de la file déjà passée, de 0 à 1. */
  avance: number;
  onSuivante(): void;
  onPrecedente?: () => void;
  onArreter(): void;
}

function CarteTri({ tache, avance, onSuivante, onPrecedente, onArreter }: Props) {
  const { foyer, membre, t, langue, modifierFoyer } = useFoyer();
  const [frequence, setFrequence] = useState(tache.frequence);
  const [portee, setPortee] = useState<Portee>(tache.portee);
  const [details, setDetails] = useState(false);

  if (details) {
    return (
      <EditeurTache
        tache={{ ...tache, frequence, portee, jourEcheance: frequence === tache.frequence ? tache.jourEcheance : undefined }}
        estNouvelle={false}
        onEnregistrer={(x) => {
          modifierFoyer((f) => enregistrerTache(f, { ...x, triee: true }));
          onSuivante();
        }}
        onAnnuler={() => setDetails(false)}
      />
    );
  }

  const garder = () => {
    modifierFoyer((f) => trierTache(f, tache.id, { garder: true, frequence, portee }));
    onSuivante();
  };
  const jamais = () => {
    modifierFoyer((f) => trierTache(f, tache.id, { garder: false }));
    onSuivante();
  };

  const portees: Record<string, { portee: Portee; libelle: string }> = {
    commun: { portee: { type: 'commun' }, libelle: t('tache.commun') },
    chacun: { portee: { type: 'chacun' }, libelle: t('tache.chacun') },
  };
  for (const m of foyer.membres) {
    portees[`membre:${m.id}`] = {
      portee: { type: 'membre', membreId: m.id },
      libelle: m.id === membre.id ? t('tache.seulementMoi') : t('tache.seulement', { prenom: m.prenom }),
    };
  }
  const clePortee = portee.type === 'membre' ? `membre:${portee.membreId}` : portee.type;

  return (
    <div className="ecran ecran-taches">
      <div className="barre-titre">
        <button type="button" className="bouton-lien" onClick={onArreter}>
          ‹ {t('tri.arreter')}
        </button>
      </div>
      <div className="tri-avance" aria-hidden="true">
        <span style={{ width: `${avance * 100}%` }} />
      </div>

      <div className="carte">
        <p className="carte-action-tache">{t(`domaine.${tache.domaine}` as Cle)}</p>
        <h1>{texteDans(tache.nom, langue)}</h1>
        <ul className="tri-etapes">
          {tache.microEtapes.map((e) => (
            <li key={e.id}>{texteDans(e.texte, langue)}</li>
          ))}
        </ul>

        <div className="champ">
          <span className="champ-etiquette">{t('tache.frequence')}</span>
          <Puces etiquette={t('tache.frequence')} options={FREQUENCES} valeur={frequence} onChange={(f) => setFrequence(f)} libelle={(f) => t(`frequence.${f}` as Cle)} />
        </div>
        <div className="champ">
          <span className="champ-etiquette">{t('tache.pourQui')}</span>
          <Puces etiquette={t('tache.pourQui')} options={Object.keys(portees)} valeur={clePortee} onChange={(c) => setPortee(portees[c].portee)} libelle={(c) => portees[c].libelle} />
        </div>

        <div className="barre-actions tri-choix">
          <button type="button" className="bouton bouton--doux" onClick={jamais}>
            {t('tri.jamais')}
          </button>
          <button type="button" className="bouton bouton--principal" onClick={garder}>
            {t('tri.garder')}
          </button>
        </div>
        <button type="button" className="bouton-lien" onClick={() => setDetails(true)}>
          {t('tri.details')}
        </button>
      </div>

      {onPrecedente && (
        <button type="button" className="bouton-lien" onClick={onPrecedente}>
          ‹ {t('tri.precedente')}
        </button>
      )}
    </div>
  );
}
