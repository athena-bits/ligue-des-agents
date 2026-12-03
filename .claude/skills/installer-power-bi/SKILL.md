---
name: installer-power-bi
description: Installe Power BI Desktop sur Windows sans droits administrateur (Microsoft Store via winget). Sur Mac, explique l'alternative (skill tableau-de-bord-html). À utiliser quand le joueur demande d'installer Power BI.
---

# Installer Power BI Desktop

## Étapes
1. **Détecte le système** avec `uname -s` (ou `ver` si `uname` n'existe pas).
   - `Darwin` → **Mac** : va à l'étape 6.
   - `MINGW…`, `MSYS…`, `CYGWIN…` ou Windows → continue.
2. **Explique en 2 lignes** ce qui va se passer (« j'installe Power BI Desktop depuis le Microsoft Store, gratuit, sans
   mot de passe administrateur ; ça prend 2 à 5 minutes ») et **demande l'accord** du joueur.
3. **Vérifie winget** : `winget --version`. S'il manque, demande au joueur d'installer « Programme d'installation
   d'application » (App Installer) depuis le Microsoft Store, puis recommence.
4. **Installe** (version Microsoft Store, sans droits administrateur) :
   ```
   winget install --id 9NTXR16HNW1T --source msstore --accept-package-agreements --accept-source-agreements
   ```
   Si le Store est bloqué sur cette machine, essaie :
   ```
   winget install -e --id Microsoft.PowerBI --accept-package-agreements --accept-source-agreements
   ```
   (Windows peut afficher une fenêtre « Autoriser les modifications ? » : le joueur clique **Oui**.)
   Si les deux échouent : donne le lien de téléchargement officiel https://www.microsoft.com/download/details.aspx?id=58494
   et propose la skill `tableau-de-bord-html` en attendant.
5. **Vérifie** : `winget list --name "Power BI"`. Dis au joueur d'ouvrir **Power BI Desktop** depuis le menu Démarrer.
   Aucun compte n'est nécessaire : si une fenêtre de connexion s'ouvre, il peut la **fermer**.
6. **Mac** : Power BI Desktop n'existe pas sur Mac. Propose la skill `tableau-de-bord-html` (tableau de bord interactif
   dans le navigateur, avec les mêmes données).

## Garde-fous
- N'installe rien d'autre que Power BI Desktop. Demande toujours l'accord avant d'installer.
- Ne demande jamais de mot de passe ni de compte Microsoft.

## Origine et audit
- Origine : écrite pour la Ligue des Agents (commandes winget officielles de Microsoft).
- Audit : seules des commandes `winget` d'installation et de vérification sont utilisées.
