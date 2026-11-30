# Rapport d’audit

Projet : `atelierjs-maquette` · 27/11/2026 15:18:44 · 19 min · 6 page(s) · audit standard

## Résumé

- Statut : **90 échec(s)**
- Passe : `20261127-135921-standard` · version ?v=2
- Échecs : **90**
- À regarder : **22**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (4), souris immobile (4), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en rideau |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### zone tactile sous 44 px (18)

- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(1) > ul > li:nth-of-type(1) > button.carte-village « Vesqueville 4 km » — 143 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(1) > ul > li:nth-of-type(2) > button.carte-village « Mirwart 9 km » — 117 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(1) > ul > li:nth-of-type(3) > button.carte-village « Awenne 9 km » — 121 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(1) > ul > li:nth-of-type(4) > button.carte-village « Nassogne 12 km » — 143 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(1) > ul > li:nth-of-type(5) > button.carte-village « Hives 20 km » — 113 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(1) > ul > li:nth-of-type(6) > button.carte-village « Neufchâteau 21 km » — 160 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(1) > ul > li:nth-of-type(7) > button.carte-village « Paliseul 22 km » — 128 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(1) > ul > li:nth-of-type(8) > button.carte-village « La Roche-en-Ardenne 23 km » — 220 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(2) > ul > li:nth-of-type(1) > button.carte-village « Nollevaux 27 km » — 141 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(2) > ul > li:nth-of-type(2) > button.carte-village « Viville 47 km » — 115 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(2) > ul > li:nth-of-type(3) > button.carte-village « Saint-Léger 50 km » — 152 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(2) > ul > li:nth-of-type(4) > button.carte-village « Habergy 53 km » — 132 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(2) > ul > li:nth-of-type(5) > button.carte-village « Wierde 53 km » — 122 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(2) > ul > li:nth-of-type(6) > button.carte-village « Thimister 78 km » — 138 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(3) > ul > li:nth-of-type(1) > button.carte-village « Strassen 68 km » — 135 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(3) > ul > li:nth-of-type(2) > button.carte-village « Luxembourg 71 km » — 159 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(3) > ul > li:nth-of-type(3) > button.carte-village « Esch-sur-Alzette 73 km » — 185 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.carte-groupe:nth-of-type(3) > ul > li:nth-of-type(4) > button.carte-village « Howald 74 km » — 126 × 40 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### texte sous 12 px (72)

- **texte sous 12 px** — `/realisations` — li#escaliers-vesqueville > button.projet-bouton > span.projet-photos « 5 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-vesqueville > p.projet-famille:nth-of-type(1) « ESCALIERS » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-mirwart > button.projet-bouton > span.projet-photos « 5 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-mirwart > p.projet-famille:nth-of-type(1) « ESCALIERS » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-lamoline > button.projet-bouton > span.projet-photos « 5 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-lamoline > p.projet-famille:nth-of-type(1) « ESCALIERS » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-viville > button.projet-bouton > span.projet-photos « 5 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-viville > p.projet-famille:nth-of-type(1) « ESCALIERS » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-strassen > button.projet-bouton > span.projet-photos « 4 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-strassen > p.projet-famille:nth-of-type(1) « ESCALIERS » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-howald > button.projet-bouton > span.projet-photos « 3 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-howald > p.projet-famille:nth-of-type(1) « ESCALIERS » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-esch-sur-alzette > button.projet-bouton > span.projet-photos « 5 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-esch-sur-alzette > p.projet-famille:nth-of-type(1) « ESCALIERS » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-thimister > button.projet-bouton > span.projet-photos « 5 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-thimister > p.projet-famille:nth-of-type(1) « ESCALIERS » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-habergy > button.projet-bouton > span.projet-photos « 5 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-habergy > p.projet-famille:nth-of-type(1) « ESCALIERS » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-awenne > button.projet-bouton > span.projet-photos « 5 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#escaliers-awenne > p.projet-famille:nth-of-type(1) « ESCALIERS » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#portes-lorcy > button.projet-bouton > span.projet-photos « 4 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#portes-lorcy > p.projet-famille:nth-of-type(1) « PORTES » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#portes-hives > button.projet-bouton > span.projet-photos « 4 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#portes-hives > p.projet-famille:nth-of-type(1) « PORTES » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#portes-howald > button.projet-bouton > span.projet-photos « 2 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#portes-howald > p.projet-famille:nth-of-type(1) « PORTES » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#portes-luxembourg > button.projet-bouton > span.projet-photos « 2 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#portes-luxembourg > p.projet-famille:nth-of-type(1) « PORTES » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#verrieres-vesqueville > button.projet-bouton > span.projet-photos « 5 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#verrieres-vesqueville > p.projet-famille:nth-of-type(1) « VERRIÈRES » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#verrieres-hives > button.projet-bouton > span.projet-photos « 5 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#verrieres-hives > p.projet-famille:nth-of-type(1) « VERRIÈRES » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#verrieres-redoute > button.projet-bouton > span.projet-photos « 5 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#verrieres-redoute > p.projet-famille:nth-of-type(1) « VERRIÈRES » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#verrieres-paliseul > button.projet-bouton > span.projet-photos « 5 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#verrieres-paliseul > p.projet-famille:nth-of-type(1) « VERRIÈRES » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#verrieres-neufchateau > button.projet-bouton > span.projet-photos « 5 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#verrieres-neufchateau > p.projet-famille:nth-of-type(1) « VERRIÈRES » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#verrieres-howald > button.projet-bouton > span.projet-photos « 4 photos » — 11.8 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **texte sous 12 px** — `/realisations` — li#verrieres-howald > p.projet-famille:nth-of-type(1) « VERRIÈRES » — 11.5 px _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- … et 32 autres (rapport.json)

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 2 de donnees/site.json

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### section sans visuel (2)

- **section sans visuel** — `/` — section#carte « OÙ NOUS TRAVAILLONS D'Ardenne au Grand-Duché Les v » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#acces « ACCÈS Venir à l'atelier Rue de la Teinture 47, 687 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### texte de contenu sous 13 px (ordinateur) (11)

- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/atelier` — ol.frise-liste > li.frise-etape:nth-of-type(1) > figure.media.frise-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/atelier` — ol.frise-liste > li.frise-etape.frise-etape--d:nth-of-type(4) > figure.media.frise-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/atelier` — ol.frise-liste > li.frise-etape:nth-of-type(5) > figure.media.frise-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/atelier` — ol.frise-liste > li.frise-etape.frise-etape--d:nth-of-type(6) > figure.media.frise-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/savoir-faire` — ul.techniques-grille.fx-fini > li.technique:nth-of-type(1) > figure.media.technique-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/savoir-faire` — ul.techniques-grille.fx-fini > li.technique:nth-of-type(2) > figure.media.technique-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/savoir-faire` — ul.techniques-grille.fx-fini > li.technique:nth-of-type(3) > figure.media.technique-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/savoir-faire` — ul.techniques-grille > li.technique:nth-of-type(1) > figure.media.technique-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/savoir-faire` — ul.techniques-grille > li.technique:nth-of-type(2) > figure.media.technique-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/savoir-faire` — ul.techniques-grille > li.technique:nth-of-type(3) > figure.media.technique-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_

### typographie française (1)

- **typographie française** — `/contact` — aside.demande-cote > div.dp:nth-of-type(1) > p.dp-legende > span « Escaliers, verrières, portes, intérieurs, extérieu » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/atelier` — écran différent à la même position après rechargement (5.4 %), voir comparaisons/rechargement-atelier-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/savoir-faire` — écran différent à la même position après rechargement (14.8 %), voir comparaisons/rechargement-savoir-faire-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=2
- Audit standard : étapes lourdes sur /, /atelier, /contact, /realisations, /savoir-faire.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2707 ms depuis le premier octet
- Ouverture /atelier (1366×768) : 2647 ms depuis le premier octet
- film de l'ouverture /atelier 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (1366×768) : 2644 ms depuis le premier octet
- Ouverture /realisations (1366×768) : 2674 ms depuis le premier octet
- Ouverture /savoir-faire (1366×768) : 2617 ms depuis le premier octet
- Ouverture / (390×844) : 2655 ms depuis le premier octet
- Ouverture /atelier (390×844) : 2625 ms depuis le premier octet
- film de l'ouverture /atelier 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2643 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /realisations (390×844) : 2621 ms depuis le premier octet
- Ouverture /savoir-faire (390×844) : 2662 ms depuis le premier octet
- bords de l’écran /atelier 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 599 images d’intro, 11 de voile et 131 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran /atelier : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Tient dans l'écran /savoir-faire : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 450, tâche la plus longue 0 ms
- Fluidité /atelier 1366×768 (molette) : 0 % d'images lentes sur 376, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 179, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 0 % d'images lentes sur 382, tâche la plus longue 0 ms
- Fluidité /savoir-faire 1366×768 (molette) : 0 % d'images lentes sur 453, tâche la plus longue 68 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1350, tâche la plus longue 0 ms
- Fluidité /atelier 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /realisations 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /savoir-faire 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Vitesse / : 0.45 s de calcul au chargement (téléphone ralenti).
- Vitesse /atelier : 0.24 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisations : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /savoir-faire : 0.25 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/realisations --seulement=fichiers,mesures
```
