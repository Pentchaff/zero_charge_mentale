# Zéro Charge Mentale

Un hub qui retire à un foyer la charge mentale de son quotidien : décider quoi faire, quand, et ne rien oublier.

## Personnes

**Foyer** :
Le groupe de personnes qui partagent un logement et son quotidien. Le premier foyer réel est un couple.
_Avoid_ : ménage, famille, maison, compte

**Membre** :
Une personne qui fait partie d'un foyer et utilise l'app.
_Avoid_ : utilisateur, profil, participant

## Quotidien

**Tâche** :
Une chose à faire pour que le foyer fonctionne, qu'on en ait envie ou non, et qui revient régulièrement (sortir les poubelles, lancer une machine).
_Avoid_ : corvée, todo, chose à faire, habitude

**Habitude** :
Un changement qu'un membre choisit de construire pour lui-même (marcher 10 minutes). Hors V1.
_Avoid_ : routine, objectif, tâche

**Domaine** :
Un grand pan du quotidien qui regroupe des tâches. En V1 : logement, linge, repas et courses, soins de base.
_Avoid_ : catégorie, thème

**Tâche personnelle** :
Une tâche que chaque membre fait pour lui-même (se brosser les dents, manger). Son avancement est suivi par membre et n'est jamais montré (ADR 0021).
_Avoid_ : tâche individuelle, habitude, routine

**Soin de base** :
Une tâche personnelle qui touche au corps (boire, manger, se laver, s'habiller). Désactivée par défaut, activée par chaque membre pour lui-même (ADR 0028).
_Avoid_ : hygiène, routine, habitude

**Moment** :
La partie de la journée où une tâche peut être proposée : matin, après-midi ou soir. Facultatif (ADR 0029).
_Avoid_ : heure, horaire, créneau, échéance

**Enchaînement** :
Le lien entre deux tâches dont l'une n'a de sens qu'après l'autre (lancer une machine, puis étendre le linge).
_Avoid_ : dépendance, prérequis, routine

**Foyer type** :
L'ensemble de tâches pré-remplies avec lequel l'app démarre, avant tout ajustement par le foyer.
_Avoid_ : template, configuration par défaut, modèle

## Interaction

**Prochaine action** :
La seule tâche que l'app présente à un membre quand il l'ouvre.
_Avoid_ : suggestion, liste, tâche du jour

**Pas maintenant** :
La réponse d'un membre qui repousse la prochaine action sans aucune conséquence ni reproche.
_Avoid_ : reporter, ignorer, en retard

**Écarter** :
La réponse « Je ne fais jamais ça » : la tâche quitte le foyer pour de bon.
_Avoid_ : supprimer, archiver

**Tri** :
Le passage en revue des tâches par l'aidant, une par une, pour adapter le foyer type à son foyer.
_Avoid_ : configuration, paramétrage, questionnaire

## Couple et partage

**Aidant** :
Le membre du foyer qui paramètre l'app pour l'autre. En V1, c'est le conjoint qui a plus d'énergie.
_Avoid_ : administrateur, admin, gestionnaire

**Effort** :
Le poids d'une tâche : léger, moyen ou lourd. Sert à choisir la prochaine action en fonction de l'énergie du membre.
_Avoid_ : difficulté, priorité, complexité

**Énergie** :
L'état déclaré par un membre à l'ouverture de l'app (🪫 / 🔋 / ⚡). Facultatif : sans réponse, l'app considère l'énergie basse.
_Avoid_ : humeur, moral, forme

**Pot commun** :
L'ensemble des tâches du foyer. Aucune tâche n'est attribuée à un membre en particulier. Ce qui n'est pas pris par l'un revient à l'autre. Exceptions : les tâches personnelles et les tâches réservées à un membre (ADR 0016).
_Avoid_ : pool, file d'attente

## Compagnon

**Compagnon** :
Un personnage virtuel qui vit dans l'app et dont le membre prend soin. Accomplir une tâche fait du bien au compagnon. Le compagnon ne souffre jamais, ne meurt pas et ne régresse pas si le membre ne fait rien : il attend, content.
_Avoid_ : pet, animal, mascotte, avatar, Tamagotchi

**Écureuil** :
La forme du compagnon en V1. Un seul design pour tous les membres, en SVG animé.
_Avoid_ : pet, animal, mascotte

**Cycle de vie** :
L'ensemble des animations et activités autonomes du compagnon, liées à l'heure du jour (dormir, grignoter, regarder par la fenêtre). Le compagnon « existe » même quand le membre ne fait rien.
_Avoid_ : état, mode, routine

**Émote** :
Un geste affectueux qu'un membre envoie au compagnon de l'autre : câlin, bisou, pat pat sur la tête. C'est le canal d'attention entre les deux membres du couple. Ce n'est pas un message, c'est un geste.
_Avoid_ : cadeau, action, message, notification

**Micro-étape** :
Un geste concret et faisable en quelques minutes, qui fait partie d'une tâche plus grosse. « Nettoyer la salle de bain » n'est pas une micro-étape. « Passer un coup de produit à vitre sur le miroir » en est une. Par défaut, l'app les propose une par une (« pas à pas ») ; le foyer peut choisir qu'une tâche soit proposée « en une fois » (ADR 0030).
_Avoid_ : sous-tâche, étape, action, step

**Rappel** :
Un message personnel qu'un membre se programme à une heure donnée (« rappel du matin »). Désactivé par défaut, jamais visible par l'autre, sans nom de médicament (ADR 0006, ADR 0007).
_Avoid_ : alarme, alerte, notification, aide-mémoire

**Code d'invitation** :
Les 8 caractères qui permettent à un membre de rejoindre un foyer depuis son téléphone (ADR 0024).
_Avoid_ : mot de passe, identifiant, lien magique

**Code de retour** :
Les 12 caractères personnels qui permettent à un membre de retrouver sa maison, son avatar et son Rikki quand son téléphone a tout oublié (ADR 0024).
_Avoid_ : mot de passe, code de récupération, sauvegarde

**Aide-mémoire** :
Une information pratique que l'app retient pour le foyer et affiche au moment utile. Exemple : « Le chiffon à poussière est dans le deuxième tiroir du meuble TV. » Ce n'est pas une tâche, c'est un contexte.
_Avoid_ : note, rappel, info, astuce

**Rikki** :
Le nom du compagnon (l'écureuil). C'est aussi le nom de l'app sur l'écran d'accueil.
_Avoid_ : Zéro Charge Mentale, ZCM, l'app

**Avatar** :
Un personnage humain mignon en SVG qui représente le membre dans l'app, style Mii. Créé à l'onboarding avec un éditeur simple (visage, cheveux, couleur). C'est l'avatar qui accomplit les micro-étapes et qui interagit avec l'avatar de l'autre membre (émotes). Le compagnon (Rikki) est le pet de l'avatar.
_Avoid_ : profil, personnage, Mii, icône

**Activité** :
Ce que fait un avatar dans la maison quand il n'accomplit pas de micro-étape : lire sur le canapé, boire un thé, cuisiner, prendre un bain, dormir, faire un câlin à Rikki. Elle dépend de la pièce, de l'heure et des décorations débloquées ; en mode 🪫, seulement des activités calmes. Ce n'est jamais une tâche déguisée : l'avatar ne fait pas le ménage tout seul.
_Avoid_ : animation, occupation, cycle de vie (réservé à Rikki), tâche

**Éditeur d'avatar** :
L'écran de création de l'avatar : quelques curseurs et choix visuels (forme du visage, coiffure, couleur de peau, yeux, accessoires). Aussi simple que l'éditeur Mii. Accessible à l'onboarding et modifiable plus tard.
_Avoid_ : character creator, personnalisation

**Maison** :
Le décor dans lequel vivent l'avatar et Rikki : une représentation simplifiée du vrai logement du foyer (pièces, meubles, couleurs). La maison évolue avec les tâches accomplies (nouveaux meubles, décorations). C'est le « monde » de l'app.
_Avoid_ : arrière-plan, décor, scène, environnement
