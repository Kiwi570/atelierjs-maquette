/* L'atelier : écran partagé menuiserie | ferronnerie, méthode en sept étapes sur une frise, l'équipe, Saint-Hubert. */
import { html } from '../../outils/gabarit.mjs';
import { appelFinal, fleche, alt, mediaOuDessin } from '../gabarits/blocs.mjs';

export const page = { cle: 'atelier', fichier: 'atelier', imagePartage: 'atelier-menuiserie-1280.webp' };
const DESSINS = ['croquis', 'croquis', 'croquis', 'echantillons', 'finitions', 'rabot', 'croquis'];

export default (c) => html`
<section class="po po--partage ecran" id="debut">
  <div class="partage-photos" data-iris-centre>
    <div class="partage-col">
      ${c.media({ nom: 'atelier-menuiserie', alt: alt(c, 'atelier-menuiserie'), cadrage: '49% 34%', priorite: true, classe: 'partage-media', sizes: '(max-width: 760px) 50vw, 30vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
      <p class="partage-etiquette">${c.t('atelier.menuiserie')}</p>
    </div>
    <span class="partage-trait" data-effet="trait" aria-hidden="true"></span>
    <div class="partage-col">
      ${c.media({ nom: 'atelier-ferronnerie', alt: alt(c, 'atelier-ferronnerie'), cadrage: '48% 46%', priorite: true, classe: 'partage-media', sizes: '(max-width: 760px) 50vw, 30vw', attrs: 'data-fx="parallaxe" data-fx-force="12"' })}
      <p class="partage-etiquette">${c.t('atelier.ferronnerie')}</p>
    </div>
  </div>
  <div class="partage-texte">
    <p class="surtitre po-anime">${c.t('atelier.surtitre')}</p>
    <h1 class="po-titre" data-anime="gsap"><span class="ouv-l"><span class="po-ligne">${c.t('atelier.titre1')}</span></span><span class="ouv-l"><span class="po-ligne accent">${c.t('atelier.titre2')}</span></span></h1>
    <p class="po-anime masque-ecran-tres-bas">${c.t('atelier.texte')}</p>
    <p class="po-actions po-anime">
      ${c.lien('contact', { ancre: 'demande', classe: 'bouton', texte: c.t('commun.parlerProjet'), attrs: 'data-action-principale' })}
      <span class="po-info" data-info-cle>${c.t('atelier.info')}</span>
    </p>
  </div>
</section>

<section class="methode-frise conteneur" id="methode">
  <div class="mf-tete">
    <p class="surtitre">${c.t('atelier.methodeSurtitre')}</p>
    <h2 class="titre-section" data-anime="lignes">${c.t('atelier.methodeTitre')}</h2>
    <p data-anime>${c.t('atelier.methodeTexte')}</p>
  </div>
  <div class="frise" data-frise>
  <span class="frise-ligne" aria-hidden="true"><span class="frise-remplie" data-effet="trait"></span></span>
  <ol class="frise-liste">
    ${c.donnees.methode.map((e, i) => html`<li class="frise-etape${i % 2 ? ' frise-etape--d' : ''}">
      <span class="frise-point" aria-hidden="true"></span>
      ${mediaOuDessin(c, { nom: e.image, alt: alt(c, e.image) || e.titre, classe: 'frise-media', sizes: '(max-width: 760px) 80vw, 34vw', attrs: 'data-anime="rideau"' }, DESSINS[i])}
      <div class="frise-texte">
        <p class="frise-n">${c.t('atelier.etape', { n: i + 1 })}</p>
        <h3>${e.titre}</h3>
        <p>${e.texte}</p>
      </div>
    </li>`)}
  </ol>
  </div>
</section>

<section class="architecte bande-acier" id="architecte">
  <div class="conteneur architecte-grille">
    <h2 class="titre-section" data-anime="lignes">${c.t('atelier.architecteTitre')}</h2>
    <div>
      <p data-anime>${c.t('atelier.architecteTexte')}</p>
      <figure class="architecte-3d" data-anime="rideau">
        ${c.media({ nom: 'methode-visualisation', alt: alt(c, 'methode-visualisation'), classe: 'architecte-media', sizes: '(max-width: 760px) 100vw, 40vw' })}
      </figure>
    </div>
  </div>
</section>

<section class="equipe conteneur" id="equipe">
  <div class="equipe-tete">
    <p class="surtitre">${c.t('atelier.equipeSurtitre')}</p>
    <h2 class="titre-section" data-anime="lignes">${c.t('atelier.equipeTitre')}</h2>
    <p data-anime>${c.t('atelier.equipeTexte')}</p>
  </div>
  <ul class="equipe-liste" data-anime="cascade">
    ${c.site.equipe.map((p) => html`<li class="personne">
      ${c.media({ nom: p.portrait, alt: p.nom, classe: 'personne-media', sizes: '96px' })}
      <div>
        <h3>${p.nom}</h3>
        <p><a class="personne-tel" href="tel:${p.telephoneLien}">${p.telephone}</a><br><span class="selectionnable">${p.email}</span></p>
      </div>
    </li>`)}
    <li class="personne personne--standard">
      <span class="personne-logo" aria-hidden="true"></span>
      <div>
        <h3>${c.t('commun.standard')}</h3>
        <p><a class="personne-tel" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a><br><span class="selectionnable">${c.site.contact.email}</span></p>
      </div>
    </li>
  </ul>
  <div class="lieu" data-anime>
    <h3>${c.t('atelier.lieuTitre')}</h3>
    <p>${c.t('atelier.lieuTexte')}</p>
    <p>${c.lien('contact', { ancre: 'acces', classe: 'lien-fleche', texte: html`${c.t('atelier.lieuLien')} ${fleche}` })}</p>
  </div>
</section>

${appelFinal(c)}
`;
