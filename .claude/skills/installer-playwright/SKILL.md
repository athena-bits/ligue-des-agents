---
name: installer-playwright
description: Installe Node.js si besoin puis ajoute le serveur MCP Playwright au projet, pour que Claude puisse ouvrir et lire des pages web (ERP, formulaires). À utiliser quand le joueur demande d'installer Playwright ou de laisser Claude ouvrir un navigateur.
---

# Installer Playwright MCP (Claude pilote un navigateur)

## Étapes
1. **Explique en 2 lignes** : « Playwright permet à Claude d'ouvrir un navigateur, de lire des pages et de remplir des
   formulaires pour toi. Il faut Node.js. » Demande l'accord du joueur.
2. **Vérifie Node.js** : `node --version` (il faut la version 18 ou plus).
   - Absent sur **Windows** :
     ```
     winget install -e --id OpenJS.NodeJS.LTS --accept-package-agreements --accept-source-agreements
     ```
     (le joueur clique **Oui** si Windows demande l'autorisation). Ensuite le terminal doit être **redémarré** : dis au
     joueur de taper `/exit`, de fermer le terminal, d'en rouvrir un dans le dossier du jeu, de relancer `claude`, puis
     de redemander « installe Playwright ».
   - Absent sur **Mac** : si `brew --version` répond, `brew install node` ; sinon donne le lien https://nodejs.org
     (bouton LTS, fichier .pkg) et attends que le joueur ait installé.
3. **Ajoute le serveur MCP au projet** (depuis le dossier du jeu) :
   ```
   claude mcp add --transport stdio playwright --scope project -- npx -y @playwright/mcp@latest
   ```
   Cela crée le fichier `.mcp.json`.
4. **Recharge** : dis au joueur de taper `/exit` puis de relancer `claude`. Au démarrage, Claude Code demande s'il faut
   autoriser le serveur `playwright` du projet : le joueur choisit **oui**. Il peut vérifier avec `/mcp`.
5. **Si `/mcp` montre `playwright` en échec sur Windows** : remplace dans `.mcp.json` la commande par
   `"command": "cmd", "args": ["/c", "npx", "-y", "@playwright/mcp@latest", "--browser", "msedge"]`
   (Edge est toujours présent sur Windows), puis `/exit` et relance.
   **Si le navigateur est introuvable** (Mac) : ajoute `"--browser", "chromium"` aux arguments et lance une fois
   `npx -y playwright install chromium`.
6. **Premier test** : demande au joueur son lien **ERP** (sur la plateforme, carte « Mes données ») puis :
   « Ouvre ce lien avec Playwright et dis-moi combien de lignes contient la première page du grand livre. »

## Garde-fous
- Données fictives uniquement : n'ouvre jamais un site où il faudrait saisir un vrai mot de passe.
- N'installe rien d'autre que Node.js et le serveur MCP Playwright.

## Origine et audit
- Origine : https://github.com/microsoft/playwright-mcp (Microsoft, open source).
- Audit : serveur MCP local lancé par `npx` ; il pilote un navigateur sur la machine du joueur, uniquement à sa demande.
