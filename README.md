# Atelier JS · maquette v1.1

Maquette de présentation du site d'Atelier JS (menuiserie et ferronnerie, Saint-Hubert), direction « Du trait à la pièce ».
Adresse prévue : https://atelierjs-maquette.vercel.app (site statique, sans étape de construction).

## Pages

- Accueil : ouverture tracée, vision et matières, six familles de réalisations, l'escalier en plein écran, méthode avec l'avant / après réel de Nollevaux (3D puis terrasse livrée), carte des chantiers (villages en pastilles sur téléphone), ruban de 18 réalisations et ligne des partenaires, appel final. La demande de projet (Contact) suit le projet choisi en photo et se ferme par un tampon « Demande reçue » ; la visionneuse des réalisations mène à la demande préremplie. Détail des versions : CHANGELOG.md.
- Réalisations : les 36 projets du site actuel, filtres par famille (gardés dans l'adresse : `?famille=escaliers`), visionneuse (lien direct : `#exterieurs-nassogne`).
- Savoir-faire : les six métiers avec leurs listes réelles, techniques (soudure, découpe laser, thermolaquage), matières.
- L'atelier : les deux ateliers, la méthode en sept étapes, avec ou sans architecte, Julien et Sébastien.
- Contact : les trois contacts, demande de projet en quatre étapes (simulée, préremplie par `?projet=Escaliers`), accès.
- 404.

Pages du site actuel non reprises en v1 (disponibles en v2) : une fiche par réalisation (36 pages), une page par compétence (Aménagements intérieurs, Escaliers, Verrières, Menuiserie extérieure, Ferronnerie, Portes intérieures) : leur contenu est repris dans Savoir-faire et Réalisations.

## À fournir par le client (à compléter)

- Mentions légales : éditeur, numéro d'entreprise (BCE / TVA), adresse du siège · à compléter.
- Politique de confidentialité (RGPD) · à compléter.
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse publiée par Vercel dans ses conditions).
- Assurances et éventuelles qualifications · à compléter.
- Horaires d'ouverture de l'atelier : aucun n'est publié ; la page Contact dit « un appel avant de passer ».
- Rôles de Julien Schautteet et Sébastien Poncelet (non précisés sur le site actuel).
- Portraits : vérifier que la photo placée à côté de chaque nom est la bonne (reprise dans l'ordre du site actuel) ; la photo de Sébastien est petite et peu nette (510 px), une meilleure photo est à prévoir.
- Lieux de deux réalisations à préciser pour les placer sur la carte : Lamoline et Doradour.
- Crédits photos : les photos de la rénovation Redouté sont signées mathieup.com ; préciser les autres crédits.
- Crédits des illustrations générées (9 images marquées « Illustration générée » : croquis, échantillons, finitions, soudure, découpe laser, thermolaquage, rabotage, page 404) : garder la mention sur le site final.

## Retiré ou remplacé faute d'information

- Aucun prix, chiffre (année de création, nombre de projets réalisés en dehors des 36 publiés), avis ni témoignage : rien de tel n'existe sur le site actuel.
- Pas d'horaires ni de statut « ouvert maintenant ».

## Incohérences relevées sur le site actuel

- « L'atelier », « Contact » et « Projets » renvoient à l'accueil ; « Plus » n'a pas de lien.
- Deux adresses pour les escaliers (/escaliers, /escalier) et pour les verrières (/verrières, /verrieres).
- Hives est indiqué « La Roche-en-Ardenne » partout sauf sur une page (« Hives (Rochefort) »).
- Faute dans la description de partage (« spécisalisé »), consigne d'accessibilité en anglais, métadonnées d'un ancien modèle Wix (fb:admins « shlomimorad.makeup »).
- Le libellé « Howald » est répété sous chaque escalier de la page Escaliers.

## À retirer ou garder à la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs`, en-tête X-Robots-Tag dans `vercel.json`), formulaire simulé (brancher un vrai envoi), mentions « à compléter » du pied de page.
- Garder : la mention « Illustration générée » sur les images créées par IA.

## Fabrication

- Textes : `donnees/textes/fr.json` ; données : `donnees/*.json` (réalisations, familles, métiers, méthode, villages des chantiers).
- Pages : `source/pages/*.mjs`, gabarits `source/gabarits/`. Générer : `node outils/generer.mjs` (ne jamais modifier les .html à la main).
- Images : `plan-images.json`, produites par le pipeline de la bibliothèque (`node _biblio/images/produire.mjs plan-images.json`).
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/`).
