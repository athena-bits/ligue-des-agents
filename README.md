# La Ligue des Agents

Jeu de simulation du cours **Agentic AI** (M2 Finance, LBS Lac 1).
Vous fondez une entreprise fictive pilotée par des agents d'IA, vous recevez des offres d'investissement et vous
affrontez des événements de marché en créant vos propres **agents** et **skills** dans Claude Code.

Tableau de bord : **https://ligue.148-113-156-66.sslip.io**

## Démarrer

1. Sur votre **Bureau**, créez un dossier **GameCode**.
2. Ouvrez un terminal **dans ce dossier** :
   - **Windows** : ouvrez GameCode, cliquez dans la barre d'adresse, tapez `cmd`, puis Entrée ;
   - **Mac** : `Cmd + Espace` → « Terminal », puis tapez `cd ~/Desktop/GameCode`.
3. Tapez, une ligne à la fois :

```bash
git clone https://github.com/athena-bits/ligue-des-agents.git
cd ligue-des-agents
claude
```

4. Dans Claude Code, tapez :

```
start
```

L'**Examinateur** vous pose 3 chapitres de questions **à choix** (flèches ↑ ↓ puis Entrée ; « Autre » pour écrire
votre propre réponse). Environ 10 minutes : **vos réponses décident des offres que vous recevrez.**
À la fin :
1. il écrit vos fichiers dans `sortie/` ;
2. il vous montre un prompt qui crée vos deux premiers agents : **copiez-collez-le vous-mêmes** ;
3. déposez sur le [tableau de bord](https://ligue.148-113-156-66.sslip.io) : les fichiers de `sortie/`, les deux
   agents de `.claude/agents/` et `prompt.log`.

Aux séances suivantes : rouvrez le terminal dans `GameCode/ligue-des-agents` et tapez `claude`.

## Votre équipe d'agents et votre boîte à outils

- Un agent se crée **une fois** et se **réutilise** : « Utilise l'agent `mon-agent` pour… » ou `@agent-mon-agent`.
  Avec `memory: project`, il **apprend** de chaque mission sans qu'on touche à son fichier.
- À chaque manche, vous pouvez demander à Claude de **créer une skill**, de **chercher un projet open source** sur
  GitHub (il l'audite avant), et noter vos liens dans `sortie/liens.md`.
- Skills fournies : `installer-power-bi` (Windows), `installer-playwright` (Claude pilote un navigateur),
  `tableau-de-bord-html` (graphiques pour les investisseurs, Windows et Mac).

## Comprendre le dossier

| Élément | À quoi ça sert |
|---|---|
| `README.md` | ce fichier, pour **vous** (les humains) |
| `CLAUDE.md` | les instructions pour **Claude** : règles du jeu, rôle de l'Examinateur, formats des fichiers. Claude le lit à chaque session |
| `.claude/agents/` | vos **agents** : des assistants spécialisés (un fichier `.md` par agent) que Claude peut appeler |
| `.claude/skills/` | vos **skills** : des savoir-faire réutilisables (un dossier avec un `SKILL.md`) |
| `.claude/hooks/log-prompt.js` | enregistre chacun de vos prompts dans `prompt.log` (noté : qualité du prompt engineering) |
| `modeles/` | modèles vides d'agent, de skill, d'entreprise et de carte de joueur |
| `sortie/` | les fichiers que vous produisez (non envoyés sur GitHub) |

## Prérequis

- **Claude Code** installé et connecté.
- **Node.js** (version 18 ou plus) pour le journal automatique des prompts. Sans Node.js, le jeu fonctionne quand
  même : demandez simplement à Claude « Écris dans prompt.log un résumé de mes prompts de cette session ».

## Règles de sécurité

- **Données fictives uniquement** : entreprises, clients et chiffres inventés.
- **Prénoms uniquement** : jamais de nom de famille, d'e-mail ou de téléphone.
- **Ne collez jamais un mot de passe ni une clé API**, ni dans Claude, ni dans un fichier.
- Avant d'installer une skill trouvée sur Internet, demandez à Claude de lire et de résumer son `SKILL.md`.
- Toute décision qui « engage de l'argent » dans le jeu doit être validée par un humain de l'équipe.

## Ce qui est noté

Qualité des agents, skills, pertinence face à l'événement, raisonnement financier, intégrité, prompt engineering et
innovation. Chaque note est relue et validée par l'enseignant avant publication.
