/* Réalisations : grand titre puis rangée de photos qui glisse ; filtres par famille ; visionneuse. */
import { html, brut } from '../../outils/gabarit.mjs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { dimensions } from '../../outils/dimensions.mjs';
import { appelFinal, fleche, alt } from '../gabarits/blocs.mjs';

export const page = { cle: 'realisations', fichier: 'realisations', imagePartage: 'famille-verrieres-1200.webp' };
const racine = fileURLToPath(new URL('../../', import.meta.url));

/* Photo de visionneuse : la plus grande variante produite, avec ses dimensions réelles. */
function photo(c, nom) {
  const f = c.donnees.images[nom];
  if (!f || !f.largeurs || !f.largeurs.length) return null;
  const w = Math.max(...f.largeurs), src = `/assets/images/${nom}-${w}.webp`;
  const d = dimensions(join(racine, src)) || { largeur: w, hauteur: Math.round(w * 0.75) };
  const petit = Math.min(...f.largeurs);
  return { src, srcset: f.largeurs.map((l) => `/assets/images/${nom}-${l}.webp ${l}w`).join(', '), petit: `/assets/images/${nom}-${petit}.webp`, w: d.largeur, h: d.hauteur, alt: f.alt };
}

/* Filtre par matière : groupes tirés des légendes, chacun avec son échantillon du nuancier. */
const MATIERES = ['chene', 'acier-brut', 'thermolaque', 'tole', 'verre', 'noyer-douglas'];
const ECH = { chene: 'chene-brut', 'acier-brut': 'acier-brut', thermolaque: 'thermolaque', tole: 'tole-perforee', verre: 'verre', 'noyer-douglas': 'noyer' };

export default (c) => {
  const projets = c.donnees.realisations;
  const familles = c.donnees.familles;
  const nomFamille = Object.fromEntries(familles.map((f) => [f.cle, f.nom]));
  const bandeau = ['escaliers-mirwart', 'verrieres-vesqueville', 'interieurs-nestor-martin', 'exterieurs-nassogne', 'escaliers-viville', 'interieurs-hives', 'portes-lorcy', 'verrieres-paliseul', 'objets-cave-a-vins', 'escaliers-strassen']
    .map((id) => projets.find((p) => p.id === id)).filter(Boolean);
  const galeries = Object.fromEntries(projets.map((p) => [p.id, p.photos.map((n) => photo(c, n)).filter(Boolean)]));
  return html`
<section class="po po--realisations ecran" id="debut">
  <div class="conteneur po-tete">
    <p class="surtitre po-anime">${c.t('realisations.surtitre')}</p>
    <h1 class="po-titre po-titre--large" data-anime="gsap"><span class="ouv-l"><span class="po-ligne">${c.t('realisations.titre1')}</span></span><span class="ouv-l"><span class="po-ligne accent">${c.t('realisations.titre2')}</span></span></h1>
    <div class="po-cote po-anime">
      <p class="masque-ecran-bas">${c.t('realisations.texte')}</p>
      <p class="po-actions">
        <a class="bouton" href="#liste" data-action-principale data-sans-transition>${c.t('realisations.filtres')}</a>
        <span class="po-info" data-info-cle>${c.t('realisations.info')}</span>
      </p>
    </div>
  </div>
  <div class="rangee" data-iris-centre data-galerie>
    <ul class="rangee-piste" data-fx="vitesse" data-fx-force="2" aria-label="${c.s('realisations.region')}">
      ${bandeau.map((p) => html`<li class="rangee-carte"><a href="#${p.id}" data-sans-transition data-ouvrir="${p.id}" aria-label="${c.s('realisations.ouvrir', { titre: p.titre })}">
        ${c.media({ nom: p.photos[0], alt: '', classe: 'rangee-media', sizes: '(max-width: 760px) 62vw, 28vw' })}
        <span class="rangee-nom">${p.titre}<span>${nomFamille[p.famille]}</span></span></a></li>`)}
    </ul>
  </div>
</section>

<section class="liste conteneur" id="liste">
  <div class="filtres-bloc">
    <p class="filtres-titre" aria-hidden="true">${c.t('realisations.famille')}</p>
    <div class="filtres" role="group" aria-label="${c.s('realisations.filtres')}" data-anime>
      <button type="button" class="filtre" data-filtre="" aria-pressed="true">${c.t('realisations.tout')} <span>${projets.length}</span></button>
      ${familles.map((f) => html`<button type="button" class="filtre" data-filtre="${f.cle}" aria-pressed="false">${f.nom} <span>${projets.filter((p) => p.famille === f.cle).length}</span></button>`)}
    </div>
    <p class="filtres-titre" aria-hidden="true">${c.t('realisations.matiere')}</p>
    <div class="filtres filtres--matiere" role="group" aria-label="${c.s('realisations.filtresMatiere')}" data-anime>
      ${MATIERES.map((m) => html`<button type="button" class="filtre filtre--matiere" data-filtre-matiere="${m}" aria-pressed="false"><i class="filtre-ech" style="background-image:url('/assets/images/nuancier/${ECH[m]}-96.webp')" aria-hidden="true"></i>${c.t(`realisations.matieres.${m}`)} <span>${projets.filter((p) => (p.matieres || []).includes(m)).length}</span></button>`)}
    </div>
  </div>
  <p class="liste-compte" aria-live="polite" data-compte data-modele="${c.s('realisations.compte')}" data-modele-un="${c.s('realisations.compteUn')}">${c.t('realisations.compte', { n: projets.length })}</p>
  <ul class="grille-projets" data-grille-projets>
    ${projets.map((p, i) => html`<li class="projet" id="${p.id}" data-famille="${p.famille}" data-matieres="${(p.matieres || []).join(' ')}">
      <button type="button" class="projet-bouton" data-ouvrir="${p.id}" aria-label="${c.s('realisations.ouvrir', { titre: p.titre })}">
        ${c.media({ nom: p.photos[0], alt: alt(c, p.photos[0]), classe: 'projet-media', sizes: '(max-width: 560px) 100vw, (max-width: 1000px) 50vw, 33vw', attrs: `data-anime="rideau" style="--delai:${(i % 3) * 0.1}s"` })}
        <span class="projet-photos">${c.t('realisations.photos', { n: galeries[p.id].length })}</span>
      </button>
      <p class="projet-famille">${nomFamille[p.famille]}${p.lieu && p.lieu !== p.titre ? html`<span class="projet-lieu"> · ${p.lieu}</span>` : ''}</p>
      <h2 class="projet-titre">${p.titre}</h2>
      <p class="projet-legende">${p.legende}</p>
    </li>`)}
  </ul>
  <p class="liste-vide" data-liste-vide hidden>${c.t('realisations.aucun')}</p>
</section>

<div class="visionneuse" data-visionneuse data-recouvrement hidden role="dialog" aria-modal="true" aria-label="${c.s('realisations.visionneuse')}">
  <div class="vis-scene">
    <figure class="vis-figure"><figcaption class="vis-legende"><strong class="vis-titre"></strong> <span class="vis-texte"></span></figcaption></figure>
  </div>
  <div class="vis-pied">
    <p class="vis-compte" aria-live="polite" data-modele="${c.s('realisations.position')}"></p>
    <a class="bouton vis-projet" href="${c.url('contact', 'demande')}" data-base="${c.url('contact', 'demande')}" data-libelle="${c.libelle('contact')}" data-vis-projet>${c.t('realisations.commeCelui')} ${fleche}</a>
  </div>
  <button type="button" class="vis-bouton vis-prec" aria-label="${c.s('realisations.precedente')}">${fleche}</button>
  <button type="button" class="vis-bouton vis-suiv" aria-label="${c.s('realisations.suivante')}">${fleche}</button>
  <button type="button" class="vis-fermer">${c.t('commun.fermer')}</button>
  <p class="vis-aide">${c.t('realisations.aide')}</p>
</div>
<script type="application/json" id="galeries">${brut(JSON.stringify({ galeries, projets: Object.fromEntries(projets.map((p) => [p.id, { titre: p.titre, lieu: p.lieu, legende: p.legende, famille: nomFamille[p.famille] }])) }).replace(/</g, '\\u003c'))}</script>

${appelFinal(c)}
`;
};
