/* Page 404 aux couleurs du client, avec son image. */
import { html } from '../../outils/gabarit.mjs';
import { existsSync } from 'node:fs';
export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };
const grok = existsSync(new URL('../../assets/images/grok/page-404-1280.webp', import.meta.url));
export default (c) => html`
<section class="introuvable ecran" id="debut">
  ${c.media({ nom: grok ? 'grok/page-404' : 'projets/interieurs-hives-3', alt: grok ? c.donnees.images['grok/page-404'].alt : '', priorite: true, classe: 'introuvable-media', sizes: '100vw', attrs: 'data-fx="zoom" data-iris-centre' })}
  <div class="conteneur introuvable-texte">
    <h1 class="titre-page" data-anime="lignes">${c.t('introuvable.titre')}</h1>
    <p data-anime>${c.t('introuvable.texte')}</p>
    <p class="introuvable-actions" data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('realisations', { classe: 'bouton bouton--clair-contour', texte: c.t('introuvable.realisations') })}</p>
    <p class="introuvable-info" data-info-cle>${c.site.contact.telephone}</p>
  </div>
</section>
`;
