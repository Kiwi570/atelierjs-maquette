# Rapport d’audit

Projet : `atelierjs-maquette` · 30/11/2026 14:08:53 · 20 min · 6 page(s) · audit standard

## Résumé

- Statut : **18 échec(s)**
- Passe : `20261130-124853-standard` · version ?v=3
- Échecs : **18**
- À regarder : **17**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (5), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (7), souris immobile (4), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en rideau |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✓ présent | sur /contact |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### contraste insuffisant (15)

- **contraste insuffisant** — `/` — figure.carte-figure > svg.carte-svg > g.carte-anneaux:nth-of-type(1) > text.carte-anneau:nth-of-type(1) — 1.00:1 (minimum 4.5:1) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **contraste insuffisant** — `/` — figure.carte-figure > svg.carte-svg > g.carte-anneaux:nth-of-type(1) > text.carte-anneau:nth-of-type(2) — 1.00:1 (minimum 4.5:1) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **contraste insuffisant** — `/` — figure.carte-figure > svg.carte-svg > g.carte-etiquettes:nth-of-type(4) > text.carte-etiquette:nth-of-type(1) — 1.00:1 (minimum 4.5:1) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **contraste insuffisant** — `/` — figure.carte-figure > svg.carte-svg > g.carte-etiquettes:nth-of-type(4) > text.carte-etiquette:nth-of-type(2) — 1.00:1 (minimum 4.5:1) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **contraste insuffisant** — `/` — figure.carte-figure > svg.carte-svg > g.carte-etiquettes:nth-of-type(4) > text.carte-etiquette:nth-of-type(3) — 1.00:1 (minimum 4.5:1) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **contraste insuffisant** — `/` — figure.carte-figure > svg.carte-svg > g.carte-etiquettes:nth-of-type(4) > text.carte-etiquette:nth-of-type(4) — 1.00:1 (minimum 4.5:1) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **contraste insuffisant** — `/` — figure.carte-figure > svg.carte-svg > g.carte-etiquettes:nth-of-type(4) > text.carte-etiquette:nth-of-type(5) — 1.00:1 (minimum 4.5:1) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **contraste insuffisant** — `/` — figure.carte-figure > svg.carte-svg > g.carte-etiquettes:nth-of-type(4) > text.carte-etiquette:nth-of-type(6) — 1.00:1 (minimum 4.5:1) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **contraste insuffisant** — `/` — figure.carte-figure > svg.carte-svg > g.carte-etiquettes:nth-of-type(4) > text.carte-etiquette:nth-of-type(7) — 1.00:1 (minimum 4.5:1) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **contraste insuffisant** — `/` — figure.carte-figure > svg.carte-svg > g.carte-etiquettes:nth-of-type(4) > text.carte-etiquette:nth-of-type(8) — 1.00:1 (minimum 4.5:1) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **contraste insuffisant** — `/` — figure.carte-figure > svg.carte-svg > g.carte-etiquettes:nth-of-type(4) > text.carte-etiquette.carte-etiquette--active:nth-of-type(9) — 1.00:1 (minimum 4.5:1) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **contraste insuffisant** — `/` — figure.carte-figure > svg.carte-svg > g.carte-etiquettes:nth-of-type(4) > text.carte-etiquette.carte-etiquette--atelier:nth-of-type(10) — 1.00:1 (minimum 4.5:1) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **contraste insuffisant** — `/` — figure.carte-figure > svg.carte-svg > g.carte-etiquettes:nth-of-type(4) > text.carte-pays:nth-of-type(11) — 1.00:1 (minimum 4.5:1) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **contraste insuffisant** — `/` — figure.carte-figure > svg.carte-svg > g.carte-etiquettes:nth-of-type(4) > text.carte-pays:nth-of-type(12) — 1.00:1 (minimum 4.5:1) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **contraste insuffisant** — `/` — figure.carte-figure > a.carte-apercu > span.ca-texte:nth-of-type(2) > span.ca-km:nth-of-type(2) « 9 km de l'atelier » — 4.48:1 (minimum 4.5:1) _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### accessibilité (axe) : color-contrast (2)

- **accessibilité (axe) : color-contrast** — `/` — .ca-km — Elements must meet minimum color contrast ratio thresholds _(390×844 normal)_
- **accessibilité (axe) : color-contrast** — `/savoir-faire` — .echantillon:nth-child(1) > a[data-libelle="Réalisations"] > .ech-nom ; .echantillon:nth-child(1) > a[data-libelle="Réalisations"] > .ech-vu ; .echantillon:nth-child(1) > a[data-libelle="Réalisations"] > .ech-voir — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### image non chargée (1)

- **image non chargée** — `/` — figure.carte-figure > a.carte-apercu > span.ca-photo:nth-of-type(1) > img.ca-img:nth-of-type(2) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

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

### section sans visuel (1)

- **section sans visuel** — `/contact` — section#acces « ACCÈS Venir à l'atelier Rue de la Teinture 47, 687 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/atelier` — écran différent à la même position après rechargement (5.4 %), voir comparaisons/rechargement-atelier-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/savoir-faire` — écran différent à la même position après rechargement (15.4 %), voir comparaisons/rechargement-savoir-faire-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=3
- Journal v3 : 1 étape(s) notée(s), 16 min de travail pour 90 min de budget, 0 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /atelier, /contact, /realisations, /savoir-faire.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2771 ms depuis le premier octet
- Ouverture /atelier (1366×768) : 2687 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2717 ms depuis le premier octet
- Ouverture /realisations (1366×768) : 2712 ms depuis le premier octet
- Ouverture /savoir-faire (1366×768) : 2672 ms depuis le premier octet
- Ouverture / (390×844) : 2782 ms depuis le premier octet
- Ouverture /atelier (390×844) : 2710 ms depuis le premier octet
- film de l'ouverture /atelier 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2649 ms depuis le premier octet
- Ouverture /realisations (390×844) : 2690 ms depuis le premier octet
- Ouverture /savoir-faire (390×844) : 2721 ms depuis le premier octet
- bords de l’écran / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 465 images d’intro, 16 de voile et 124 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran /atelier : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Tient dans l'écran /savoir-faire : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 436, tâche la plus longue 55 ms
- Fluidité /atelier 1366×768 (molette) : 0 % d'images lentes sur 398, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 192, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 0 % d'images lentes sur 377, tâche la plus longue 0 ms
- Fluidité /savoir-faire 1366×768 (molette) : 0 % d'images lentes sur 438, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1392, tâche la plus longue 0 ms
- Fluidité /atelier 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1350, tâche la plus longue 0 ms
- Fluidité /realisations 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /savoir-faire 390×844 (doigt) : 0 % d'images lentes sur 1361, tâche la plus longue 0 ms
- Vitesse / : 0.86 s de calcul au chargement (téléphone ralenti).
- Vitesse /atelier : 0.51 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.49 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisations : 0.51 s de calcul au chargement (téléphone ralenti).
- Vitesse /savoir-faire : 0.61 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/savoir-faire --seulement=fichiers,mesures
```
