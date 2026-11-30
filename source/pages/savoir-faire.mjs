/* Savoir-faire : ouverture plein cadre, six métiers (photo collante à côté du texte), techniques, matières. */
import { html } from '../../outils/gabarit.mjs';
import { appelFinal, fleche, alt, mediaOuDessin } from '../gabarits/blocs.mjs';

export const page = { cle: 'savoir-faire', fichier: 'savoir-faire', imagePartage: 'sf-ouverture-1440.webp' };

const LIENS = { escaliers: 'escaliers', verrieres: 'verrieres', portes: 'portes', interieurs: 'interieurs', exterieurs: 'exterieurs', ferronnerie: '' };

export default (c) => {
  const metiers = c.donnees.metiers;
  return html`
<section class="po po--plein" id="debut">
  ${c.media({ nom: 'sf-ouverture', alt: alt(c, 'sf-ouverture'), cadrage: '50% 46%', priorite: true, classe: 'po-plein-media', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="12" data-iris-centre' })}
  <div class="conteneur po-plein-texte">
    <p class="surtitre po-anime">${c.t('savoirfaire.surtitre')}</p>
    <h1 class="po-titre" data-anime="gsap"><span class="ouv-l"><span class="po-ligne">${c.t('savoirfaire.titre1')}</span></span><span class="ouv-l"><span class="po-ligne accent-clair">${c.t('savoirfaire.titre2')}</span></span></h1>
    <p class="po-plein-intro po-anime masque-ecran-bas">${c.t('savoirfaire.texte')}</p>
    <p class="po-actions po-anime">
      ${c.lien('contact', { ancre: 'demande', classe: 'bouton', texte: c.t('commun.parlerProjet'), attrs: 'data-action-principale' })}
      <span class="po-info" data-info-cle>${c.t('savoirfaire.info')}</span>
    </p>
  </div>
</section>



<section class="metiers conteneur" id="metiers" aria-label="${c.s('savoirfaire.sommaire')}">
  <nav class="sommaire-metiers" aria-label="${c.s('savoirfaire.sommaire')}" data-sommaire>
  <ul data-anime="cascade">${metiers.map((m, i) => html`<li><a href="#${m.cle}" data-sans-transition><span>${i + 1}</span>${m.nom}</a></li>`)}</ul>
</nav>
  ${metiers.map((m, i) => html`<article class="metier${i % 2 ? ' metier--inverse' : ''}" id="${m.cle}">
    <div class="metier-visuel">
      ${c.media({ nom: m.image, alt: alt(c, m.image), classe: 'metier-media', sizes: '(max-width: 760px) 100vw, 44vw', attrs: 'data-anime="rideau"' })}
    </div>
    <div class="metier-texte">
      <p class="metier-n">${i + 1} / ${metiers.length}</p>
      <h2 class="titre-section" data-anime="lignes">${m.nom}</h2>
      <p data-anime>${m.texte}</p>
      <ul class="metier-liste" id="liste-${m.cle}" data-anime="cascade">${m.liste.map((l) => html`<li>${l}</li>`)}</ul>
      ${m.liste.length > 5 ? html`<button type="button" class="metier-plus" data-deplier aria-controls="liste-${m.cle}" aria-expanded="true" data-plus="${c.s('savoirfaire.voirPrestations', { n: m.liste.length })}" data-moins="${c.s('savoirfaire.replier')}" hidden>${c.t('savoirfaire.replier')}</button>` : ''}
      ${m.partenaires.length ? html`<p class="metier-partenaires" data-anime><span>${c.t('savoirfaire.partenaires')}</span> ${m.partenaires.join(' · ')}</p>` : ''}
      ${LIENS[m.cle] ? html`<p data-anime>${c.lien('realisations', { params: 'famille=' + LIENS[m.cle], classe: 'lien-fleche', texte: html`${c.t('savoirfaire.voir')} ${fleche}` })}</p>` : ''}
    </div>
  </article>`)}
</section>

<section class="techniques bande-acier" id="techniques">
  <div class="conteneur">
    <p class="surtitre">${c.t('savoirfaire.techniquesSurtitre')}</p>
    <h2 class="titre-section" data-anime="lignes">${c.t('savoirfaire.techniquesTitre')}</h2>
    <ul class="techniques-grille" data-anime="cascade">
      ${[['soudure', 'grok/atelier-soudure', 'soudure'], ['laser', 'grok/atelier-decoupe-laser', 'laser'], ['thermo', 'grok/atelier-thermolaquage', 'thermo']].map(([k, img, d]) => html`<li class="technique">
        ${mediaOuDessin(c, { nom: img, alt: c.s(`savoirfaire.${k}Titre`), classe: 'technique-media', sizes: '(max-width: 760px) 100vw, 31vw' }, d)}
        <h3>${c.t(`savoirfaire.${k}Titre`)}</h3>
        <p>${c.t(`savoirfaire.${k}Texte`)}</p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="nuancier-section conteneur" id="matieres">
  <div class="nuancier-tete">
    <div>
      <p class="surtitre">${c.t('savoirfaire.matieresSurtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.t('savoirfaire.matieresTitre')}</h2>
    </div>
    <p data-anime>${c.t('savoirfaire.nuancierTexte')}</p>
  </div>
  <ul class="nuancier" data-nuancier data-effet="nuancier">
    ${c.donnees.matieres.map((m, i) => {
      const n = m.filtre ? c.donnees.realisations.filter((p) => (p.matieres || []).includes(m.filtre)).length : 1;
      const href = m.filtre ? c.url('realisations', 'liste', `matiere=${m.filtre}`) : c.url('realisations', m.projet);
      return html`<li class="echantillon" style="--i:${i}"><a href="${href}" data-libelle="${c.libelle('realisations')}">
        <span class="ech-photo"><img src="/assets/images/nuancier/${m.cle}-480.webp" alt="" width="480" height="480" loading="lazy" decoding="async"></span>
        <span class="ech-nom">${m.nom}</span>
        <span class="ech-vu">${m.vu}</span>
        <span class="ech-voir">${n > 1 ? c.t('savoirfaire.nuancierVoirN', { n }) : c.t('savoirfaire.nuancierVoirUn')} <span aria-hidden="true">→</span></span>
      </a></li>`;
    })}
  </ul>
</section>

${appelFinal(c)}
`;
};
