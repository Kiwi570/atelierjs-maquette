/* Blocs communs aux pages d'Atelier JS : flèche, texte alternatif d'une image, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';

export const fleche = brut('<svg class="fleche" viewBox="0 0 24 12" aria-hidden="true"><path d="M0 6 H22 M17 1 L22 6 L17 11" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>');
export const alt = (c, nom) => (c.donnees.images[nom] || {}).alt || '';

export function appelFinal(c) {
  return html`<section class="appel bande-acier" id="fin">
  <div class="conteneur appel-grille">
    <div>
      <h2 class="appel-titre" data-anime="lignes">${c.t('commun.appelFinalTitre1')} <span class="accent-clair">${c.t('commun.appelFinalTitre2')}</span></h2>
      <p data-anime>${c.t('commun.appelFinalTexte')}</p>
      <p class="appel-actions" data-anime>
        ${c.lien('contact', { ancre: 'demande', classe: 'bouton', texte: c.t('commun.parlerProjet'), attrs: 'data-survol="magnetique"' })}
        <a class="bouton bouton--clair-contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appelFinalAppeler')}</a>
      </p>
    </div>
    <svg class="appel-marches" data-fx="trace" data-effet="trait" viewBox="0 0 400 300" aria-hidden="true" fill="none">
      <path data-fx-trait d="M10 290 H80 V250 H150 V210 H220 V170 H290 V130 H360 V90 H392"/>
      <path data-fx-trait d="M40 290 L392 40"/>
      <path data-fx-trait class="appel-cote" d="M10 296 V284 M392 296 V284 M10 290 H392"/>
    </svg>
  </div>
</section>`;
}

/* Image du plan si elle est produite, sinon un visuel dessiné en code (jamais un cadre vide) en attendant les images Grok. */
const DESSINS = {
  soudure: '<path d="M20 150 H280" /><path d="M60 150 V90 H240 V150" /><path d="M150 90 l-18 -40 M150 90 l10 -46 M150 90 l34 -30 M150 90 l-40 -22 M150 90 l46 -8" class="d-accent"/>',
  laser: '<path d="M30 140 H270" /><path d="M150 20 V96" class="d-accent"/><path d="M60 140 l30 -40 h60 l30 40" /><circle cx="150" cy="100" r="5" class="d-accent"/>',
  thermo: '<path d="M70 30 V160 M130 30 V160 M190 30 V160 M250 30 V160" /><path d="M40 30 H280" /><path d="M58 60 h24 v70 h-24z M118 60 h24 v70 h-24z M178 60 h24 v70 h-24z M238 60 h24 v70 h-24z" class="d-accent"/>',
  croquis: '<path d="M40 150 H90 V125 H140 V100 H190 V75 H240 V50 H270" /><path d="M40 160 H270 M40 155 V165 M270 155 V165" class="d-accent"/>',
  echantillons: '<rect x="40" y="50" width="60" height="100" /><rect x="120" y="50" width="60" height="100" class="d-accent"/><rect x="200" y="50" width="60" height="100" />',
  finitions: '<circle cx="90" cy="100" r="40" /><circle cx="150" cy="100" r="40" class="d-accent"/><circle cx="210" cy="100" r="40" />',
  rabot: '<path d="M30 130 H270" /><path d="M90 130 C120 80 180 80 210 130" class="d-accent"/><path d="M110 120 h80" />',
};
export function mediaOuDessin(c, opts, dessin) {
  const f = c.donnees.images[opts.nom];
  if (f && f.largeurs && f.largeurs.length) return c.media(opts);
  return html`<figure class="media dessin ${opts.classe || ''}" data-visuel${brut(opts.attrs ? ' ' + opts.attrs : '')}><svg viewBox="0 0 300 200" role="img" aria-label="${opts.alt || ''}" fill="none">${brut(DESSINS[dessin] || DESSINS.croquis)}</svg></figure>`;
}
