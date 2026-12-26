# Une tâche peut être proposée en une fois ou pas à pas

L'ADR 0014 interdit de proposer une tâche en bloc. À l'usage, le découpage ne convient pas à toutes les tâches : « Mettre du dentifrice sur la brosse » peut aider un mauvais jour et agacer un bon. Le découpage devient donc un choix par tâche : « en une fois » ou « pas à pas ». Pas à pas reste la valeur par défaut, et les micro-étapes sont conservées dans les deux cas.

## Options écartées

- Adapter le découpage à l'énergie déclarée : moins prévisible, et l'app déciderait à la place du foyer.
