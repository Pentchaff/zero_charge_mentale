# La prochaine action tient compte du moment et des enchaînements

L'algorithme de l'ADR 0013 ignore l'heure et l'ordre entre tâches : il peut proposer d'étendre le linge sans machine faite. Une tâche peut désormais avoir un moment (matin, après-midi, soir) et suivre une autre tâche. Hors de son moment, ou tant que la précédente n'est pas faite, elle n'est pas proposée. Ces deux filtres passent avant l'effort, l'urgence et l'ancienneté, qui ne changent pas.

## Conséquences

- Les deux sont facultatifs. Une tâche dont le moment est passé n'est jamais « en retard » (ADR 0001).

## Options écartées

- Des heures précises : elles transformeraient l'app en agenda et créeraient des échéances manquées.
