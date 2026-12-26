# Roadmap

Issue du cadrage du 25 décembre 2026. Pour un seul foyer, le nôtre. Pas de dates ni de pourcentages : l'ordre suffit. Chaque élément part d'un problème constaté, pas d'une fonctionnalité.

## Constat

La v0 est en ligne, mais peu utilisée : on y va surtout pour les câlins, on oublie de l'ouvrir, et les tâches ne sont pas adaptées.

## La V1 est réussie quand…

Le membre qui a le moins d'énergie ouvre l'app de lui-même, et l'aidant n'a plus à lui rappeler les tâches. On le constate en en parlant à deux, jamais par une mesure dans l'app (ADR 0001, ADR 0005).

**Principe directeur** : on ouvre Rikki pour une émote, et une micro-étape est là si on en a envie ([ADR 0027](adr/0027-emote-au-centre.md)).

## Maintenant

### 1. On oublie d'ouvrir l'app, et une émote reçue reste silencieuse

Mettre en service la notification des émotes ([ADR 0025](adr/0025-emotes-en-attente.md)). Elle est déjà codée : il reste à suivre la partie notifications de [INSTALLATION.md](INSTALLATION.md), puis à l'activer sur chaque téléphone.

**Fini quand** : une émote envoyée à un membre absent s'affiche sur son téléphone, app fermée.

### 2. Adapter les tâches au foyer est trop laborieux

*Codé, à publier puis à essayer à deux.*

L'aidant devait ouvrir un formulaire par tâche. Lui proposer un **tri** : une tâche à la fois, « On garde » ou « Jamais chez nous », puis la fréquence et « pour qui » en un toucher. On peut s'arrêter et reprendre. Le formulaire complet reste pour les cas fins.

Les soins de base sortent du tri : ils sont désactivés par défaut et chaque membre active les siens ([ADR 0028](adr/0028-soins-de-base-au-choix.md)).

**Fini quand** : l'aidant adapte tout le foyer type en cinq minutes environ.

**Dans notre foyer** : un soin de base qu'un membre a déjà fait reste actif pour lui ; les autres sont désactivés. Tout se change dans l'onglet Tâches.

### 3. Les tâches arrivent au mauvais moment

Ajouter un **moment** facultatif (matin, après-midi, soir), réglable dans le tri, et des **enchaînements** : machine, puis étendre, puis plier ([ADR 0029](adr/0029-moment-et-enchainement.md)).

**Fini quand** : « Étendre le linge » n'est plus proposé sans machine faite, ni une tâche du soir le matin.

### 4. Le découpage ne convient pas à toutes les tâches

Dans le tri, choisir pour chaque tâche : proposée **en une fois** ou **pas à pas** ([ADR 0030](adr/0030-decoupage-au-choix.md)).

**Fini quand** : une tâche réglée « en une fois » se termine par un seul « Fait ».

## Ensuite

- **On oublie encore l'app malgré les émotes** : un bonjour quotidien de Rikki, à une heure choisie par le membre, sans parler de tâches. Seulement si l'oubli persiste après l'étape 1 ; demande de compléter l'ADR 0006.
- **L'administratif pèse** : premier candidat une fois la V1 réussie. Demande un autre modèle, ponctuel et à échéance (ADR 0003).

## Pas maintenant

- **Ouvrir à d'autres foyers** : demanderait un proxy pour Gemini (ADR 0009), de vrais comptes et un travail sur les données de santé.
- **Habitudes, budget, rendez-vous** : hors V1 (ADR 0003).
- **Prompt de Rikki dans Supabase** (ADR 0009) : le garder dans le code ne gêne personne.
- **Récupération par e-mail** (ADR 0024) : le code de retour existe déjà.
