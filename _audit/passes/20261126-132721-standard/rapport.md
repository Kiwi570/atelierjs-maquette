# Rapport d’audit

Projet : `atelierjs-maquette` · 26/11/2026 14:47:12 · 20 min · 6 page(s) · audit standard

## Résumé

- Statut : **24 échec(s)**
- Passe : `20261126-132721-standard` · version ?v=1
- Échecs : **24**
- À regarder : **55**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (8), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (4), souris immobile (4), vitesse (5), captures (1)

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

### texte coupé (8)

- **texte coupé** — `/` — section#escalier > div > p.ep-mots > span:nth-of-type(2) « pièce centrale » — coupé par section#escalier > div « L'escalier, pièce centrale » _(768×1024 normal, 844×390 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **texte coupé** — `/` — figure.carte-figure > svg.carte-svg > g.carte-anneaux:nth-of-type(1) > text.carte-anneau:nth-of-type(3) — coupé par section#carte > div.carte-bloc:nth-of-type(2) > figure.carte-figure > svg.carte-svg « Carte des villages des réalisations autour de l'at » _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte coupé** — `/` — figure.carte-figure > svg.carte-svg > g.carte-etiquettes:nth-of-type(4) > text.carte-etiquette:nth-of-type(6) — coupé par section#carte > div.carte-bloc:nth-of-type(2) > figure.carte-figure > svg.carte-svg « Carte des villages des réalisations autour de l'at » _(1920×1080 normal)_
- **texte coupé** — `/contact` — div.conteneur.acces-grille > figure.acces-carte > svg > text.ac-nom:nth-of-type(8) — coupé par section#acces > div.conteneur.acces-grille > figure.acces-carte > svg « Saint-Hubert, au centre de nos chantiers » _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte coupé** — `/realisations` — ul.rangee-piste > li.rangee-carte:nth-of-type(5) > a > span.rangee-nom « Viville Escaliers » — coupé par section#debut > div.rangee:nth-of-type(2) « Mirwart Escaliers Vesqueville Verrières Nestor Mar » _(1920×1080 normal)_
- **texte coupé** — `/realisations` — li.rangee-carte:nth-of-type(5) > a > span.rangee-nom > span « Escaliers » — coupé par section#debut > div.rangee:nth-of-type(2) « Mirwart Escaliers Vesqueville Verrières Nestor Mar » _(1920×1080 normal)_
- **texte coupé** — `/realisations` — ul.rangee-piste > li.rangee-carte:nth-of-type(6) > a > span.rangee-nom « Hives Intérieurs » — coupé par section#debut > div.rangee:nth-of-type(2) « Mirwart Escaliers Vesqueville Verrières Nestor Mar » _(1366×768 normal, 1366×768 sansWebgl)_
- **texte coupé** — `/realisations` — li.rangee-carte:nth-of-type(6) > a > span.rangee-nom > span « Intérieurs » — coupé par section#debut > div.rangee:nth-of-type(2) « Mirwart Escaliers Vesqueville Verrières Nestor Mar » _(1366×768 normal, 1366×768 sansWebgl)_

### premier écran : bouton principal hors de l’écran (3)

- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div.conteneur.introuvable-texte > p.introuvable-actions:nth-of-type(2) > a.bouton:nth-of-type(1) « Revenir à l'accueil » _(844×390 normal)_
- **premier écran : bouton principal hors de l’écran** — `/atelier` — section#debut > div.partage-texte:nth-of-type(2) > p.po-actions.po-anime:nth-of-type(3) > a.bouton « Parler de votre projet » _(320×568 normal, 320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/savoir-faire` — section#debut > div.conteneur.po-plein-texte > p.po-actions.po-anime:nth-of-type(3) > a.bouton « Parler de votre projet » _(1366×768 sansJs)_

### premier écran : information clé hors de l’écran (3)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.conteneur.introuvable-texte > p.introuvable-info:nth-of-type(3) « 061 255 289 » _(844×390 normal, 1366×768 sansJs, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/atelier` — section#debut > div.partage-texte:nth-of-type(2) > p.po-actions.po-anime:nth-of-type(3) > span.po-info « Rue de la Teinture 47, Saint-Hubert » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/savoir-faire` — section#debut > div.conteneur.po-plein-texte > p.po-actions.po-anime:nth-of-type(3) > span.po-info « Six métiers, deux ateliers » _(320×568 normal, 390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

### accessibilité (axe) : definition-list (1)

- **accessibilité (axe) : definition-list** — `/contact` — dl — <dl> elements must only directly contain properly-ordered <dt> and <dd> groups, <script>, <template> or <div> elements _(390×844 normal, 1366×768 normal)_

### image non chargée (2)

- **image non chargée** — `/contact` — div.recap-photo > figure.media.recap-media > picture > img — http://127.0.0.1:35689/assets/images/famille-escaliers-480.webp _(390×844 sansJs, 320×568 sansJs)_
- **image non chargée** — `/realisations` — div.visionneuse > div.vis-scene > figure.vis-figure > img.vis-img _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_

### contraste sur image (1)

- **contraste sur image** — `/realisations` — ul.rangee-piste > li.rangee-carte:nth-of-type(4) > a > span.rangee-nom « Nassogne Extérieurs » — 1.00:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_

### photo faible affichée en grand (1)

- **photo faible affichée en grand** — `/savoir-faire` — div.metier-visuel:nth-of-type(1) > figure.media.metier-media > picture > img « Cuisine en acier et bois sous verrière, à Saint-Hu » — sf-interieurs (5/5, faible, 33 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### carte (1)

- **carte** — `/` — le village choisi ne s’allume pas sur la carte _(1366×768, 390×844)_

### fluidité (2)

- **fluidité** — `/contact` — 2 % d'images de plus de 50 ms, tâche la plus longue 286 ms _(390×844 défilement au doigt, processeur ralenti 4 fois)_
- **fluidité** — `/realisations` — 2 % d'images de plus de 50 ms, tâche la plus longue 470 ms _(390×844 défilement au doigt, processeur ralenti 4 fois)_

### section sans effet au défilement (2)

- **section sans effet au défilement** — `/atelier` — section#debut.po.po--partage — ses effets (trait) ne bougent pas, ou sont cachés à cette taille _(1366×768 normal, 390×844 normal)_
- **section sans effet au défilement** — `/realisations` — section#debut.po.po--realisations — ses effets (trait) ne bougent pas, ou sont cachés à cette taille _(390×844 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 2 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### texte de contenu sous 13 px (ordinateur) (46)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.ouv-texte:nth-of-type(1) > p.surtitre.ouv-anime:nth-of-type(1) « MENUISERIE ET FERRONNERIE · SAINT-HUBERT » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#familles > div.conteneur.familles-tete > div > p.surtitre « RÉALISATIONS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#carte > div.carte-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « OÙ NOUS TRAVAILLONS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — figure.carte-figure > svg.carte-svg > g.carte-etiquettes:nth-of-type(4) > text.carte-pays:nth-of-type(10) — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.carte-bloc:nth-of-type(2) > div.carte-liste > div.carte-groupe:nth-of-type(1) > h3 « AUTOUR DE SAINT-HUBERT » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.carte-bloc:nth-of-type(2) > div.carte-liste > div.carte-groupe:nth-of-type(2) > h3 « ARDENNE, GAUME ET AU-DELÀ » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.carte-bloc:nth-of-type(2) > div.carte-liste > div.carte-groupe:nth-of-type(3) > h3 « GRAND-DUCHÉ DE LUXEMBOURG » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1366×768 sansJs, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/atelier` — section#debut > div.partage-texte:nth-of-type(2) > p.surtitre.po-anime:nth-of-type(1) « L'ATELIER · SAINT-HUBERT » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/atelier` — ol.frise-liste > li.frise-etape:nth-of-type(1) > figure.media.frise-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/atelier` — ol.frise-liste > li.frise-etape.frise-etape--d:nth-of-type(4) > figure.media.frise-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/atelier` — ol.frise-liste > li.frise-etape:nth-of-type(5) > figure.media.frise-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/atelier` — ol.frise-liste > li.frise-etape.frise-etape--d:nth-of-type(6) > figure.media.frise-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#demande > div.demande-tete:nth-of-type(1) > p.surtitre:nth-of-type(1) « DEMANDE DE PROJET » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#demande > div.demande-grille:nth-of-type(2) > aside.recap > p.recap-titre « VOTRE DEMANDE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — section#debut > div.conteneur.po-tete:nth-of-type(1) > p.surtitre.po-anime « RÉALISATIONS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — li#escaliers-vesqueville > p.projet-famille:nth-of-type(1) « ESCALIERS · VESQUEVILLE (SAINT-HUBERT) » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — li#escaliers-mirwart > p.projet-famille:nth-of-type(1) « ESCALIERS · MIRWART (SAINT-HUBERT) » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — li#escaliers-viville > p.projet-famille:nth-of-type(1) « ESCALIERS · VIVILLE (ARLON) » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — li#escaliers-strassen > p.projet-famille:nth-of-type(1) « ESCALIERS · STRASSEN (LUXEMBOURG) » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — li#escaliers-howald > p.projet-famille:nth-of-type(1) « ESCALIERS · HOWALD (LUXEMBOURG) » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — li#escaliers-esch-sur-alzette > p.projet-famille:nth-of-type(1) « ESCALIERS · ESCH-SUR-ALZETTE (LUXEMBOURG) » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — li#escaliers-habergy > p.projet-famille:nth-of-type(1) « ESCALIERS · HABERGY (MESSANCY) » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — li#escaliers-awenne > p.projet-famille:nth-of-type(1) « ESCALIERS · AWENNE (SAINT-HUBERT) » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/realisations` — li#portes-lorcy > p.projet-famille:nth-of-type(1) « PORTES · SAINT-HUBERT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- … et 21 autres (rapport.json)

### section sans visuel (1)

- **section sans visuel** — `/contact` — section#demande « DEMANDE DE PROJET Décrivez votre projet en quatre  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 89 ms (différence 21 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/atelier` — écran différent à la même position après rechargement (5.3 %), voir comparaisons/rechargement-atelier-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/realisations` — ul.rangee-piste — trait : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 4 étape(s) notée(s), 52 min de travail pour 110 min de budget, 30 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /atelier, /contact, /realisations, /savoir-faire.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2700 ms depuis le premier octet
- Ouverture /atelier (1366×768) : 2682 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2653 ms depuis le premier octet
- Ouverture /realisations (1366×768) : 2648 ms depuis le premier octet
- Ouverture /savoir-faire (1366×768) : 2683 ms depuis le premier octet
- film de l'ouverture /savoir-faire 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2772 ms depuis le premier octet
- Ouverture /atelier (390×844) : 2778 ms depuis le premier octet
- Ouverture /contact (390×844) : 2745 ms depuis le premier octet
- Ouverture /realisations (390×844) : 2692 ms depuis le premier octet
- Ouverture /savoir-faire (390×844) : 2772 ms depuis le premier octet
- bords de l’écran /realisations 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 446 images d’intro, 17 de voile et 120 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran /atelier : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /realisations : aucune section épinglée ou plein écran.
- Tient dans l'écran /savoir-faire : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 450, tâche la plus longue 0 ms
- Fluidité /atelier 1366×768 (molette) : 0 % d'images lentes sur 380, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 179, tâche la plus longue 0 ms
- Fluidité /realisations 1366×768 (molette) : 0 % d'images lentes sur 389, tâche la plus longue 0 ms
- Fluidité /savoir-faire 1366×768 (molette) : 1 % d'images lentes sur 392, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /atelier 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- Fluidité /savoir-faire 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 159 ms
- Vitesse / : 0.40 s de calcul au chargement (téléphone ralenti).
- Vitesse /atelier : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /realisations : 0.41 s de calcul au chargement (téléphone ralenti).
- Vitesse /savoir-faire : 0.33 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/atelier,/contact,/realisations,/savoir-faire --seulement=fichiers,mesures,parcours,fluidite,mouvement
```
