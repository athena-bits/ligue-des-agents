---
name: tableau-de-bord-html
description: Crée un tableau de bord interactif (graphiques) en HTML/CSS/JS à partir des CSV de l'ERP, pour répondre aux investisseurs. Fonctionne sur Windows et Mac (alternative à Power BI). À utiliser quand le joueur veut visualiser ses chiffres.
---

# Tableau de bord HTML

## Entrées
Les CSV de l'entreprise : `sortie/donnees/grand-livre.csv`, `clients.csv`, `budget.csv` (téléchargés depuis la carte
« Mes données » de la plateforme, ou extraits de l'ERP avec Playwright).

## Sortie
Trois fichiers dans `sortie/site/` : `index.html`, `style.css`, `script.js`.

## Étapes
1. Lis les CSV et calcule : total des dépenses et des recettes, dépenses par catégorie, recettes et dépenses par mois,
   top 5 des clients (part du chiffre d'affaires), écart budget / réalisé.
2. **Mets les données directement dans `script.js`** (tableaux JavaScript) : la plateforme affiche le site dans une zone
   isolée où le site ne peut pas télécharger de fichiers.
3. Graphiques avec **Chart.js** depuis un CDN :
   `<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>` (avant `script.js`).
   - cartes KPI en haut (trésorerie, recettes, dépenses, marge) ;
   - camembert « Où va l'argent ? » (dépenses par catégorie) ;
   - barres « Recettes et dépenses par mois » ;
   - barres horizontales « Nos 5 premiers clients » (dépendance) ;
   - une section texte « Nos réponses aux investisseurs » (3 à 5 points, chiffrés).
4. Libellés en français, montants en TND, couleurs lisibles au projecteur.
5. Dis au joueur d'**ouvrir `sortie/site/index.html`** (double-clic) pour vérifier, puis de déposer les 3 fichiers sur la
   plateforme. S'il utilise Power BI, il dépose aussi ses **captures d'écran** (.png).

## Garde-fous
- Données fictives uniquement (celles de l'ERP du jeu).
- Aucun appel réseau autre que le CDN de Chart.js.

## Origine et audit
- Origine : écrite pour la Ligue des Agents ; Chart.js : https://github.com/chartjs/Chart.js (licence MIT).
- Audit : bibliothèque de graphiques côté navigateur, sans collecte de données.
