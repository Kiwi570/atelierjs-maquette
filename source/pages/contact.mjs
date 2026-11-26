/* Contact : la photo glisse comme une porte coulissante et découvre les interlocuteurs ; demande en quatre étapes ; accès. */
import { html } from '../../outils/gabarit.mjs';
import { alt, fleche } from '../gabarits/blocs.mjs';
import { carteProche } from '../gabarits/carte.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'contact-ouverture-1280.webp' };

const radio = (nom, valeur, libelle, requis = false) => html`<label class="choix"><input type="radio" name="${nom}" value="${valeur}"${requis ? ' required' : ''}><span>${libelle}</span></label>`;

export default (c) => {
  const familles = c.donnees.familles;
  return html`
<section class="po po--porte ecran" id="debut">
  <div class="porte-scene" data-iris-centre>
    <div class="porte-contacts">
      <p class="surtitre po-anime">${c.t('contact.surtitre')}</p>
      <h1 class="po-titre" data-anime="gsap"><span class="ouv-l"><span class="po-ligne">${c.t('contact.titre1')}</span></span><span class="ouv-l"><span class="po-ligne accent">${c.t('contact.titre2')}</span></span></h1>
      <p class="po-anime masque-ecran-bas">${c.t('contact.texte')}</p>
      <p class="po-actions po-anime">
        <a class="bouton" href="#demande" data-action-principale data-sans-transition>${c.t('contact.demandeSurtitre')}</a>
        <a class="po-info po-tel" href="tel:${c.site.contact.telephoneLien}" data-info-cle>${c.t('contact.info')}</a>
      </p>
      <ul class="cartes-contact po-anime">
        ${c.site.equipe.map((p) => html`<li><strong>${p.nom}</strong><a href="tel:${p.telephoneLien}">${p.telephone}</a><span class="selectionnable">${p.email}</span></li>`)}
        <li><strong>${c.t('commun.standard')}</strong><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a><span class="selectionnable">${c.site.contact.email}</span></li>
      </ul>
    </div>
    <div class="porte-vantail" data-effet="porte">
      ${c.media({ nom: 'contact-ouverture', alt: alt(c, 'contact-ouverture'), cadrage: '50% 50%', priorite: true, classe: 'porte-media', sizes: '(max-width: 760px) 100vw, 40vw' })}
      <span class="porte-rail" aria-hidden="true"></span>
    </div>
  </div>
</section>

<section class="demande conteneur" id="demande">
  <div class="demande-tete">
    <p class="surtitre">${c.t('contact.demandeSurtitre')}</p>
    <h2 class="titre-section" data-anime="lignes">${c.t('contact.demandeTitre')}</h2>
    <p data-anime>${c.t('contact.demandeTexte')}</p>
  </div>
  <div class="demande-grille">
    <form class="etapes-form" data-formulaire data-etapes novalidate>
      <p class="etapes-progres" aria-live="polite"><span data-etape-texte data-modele="${c.s('contact.etapeSur')}">${c.t('contact.etapeSur', { i: 1, n: 4 })}</span><span class="etapes-barre" aria-hidden="true"><span></span></span></p>
      <fieldset class="etape" data-etape="1">
        <legend>${c.t('contact.e1Question')}</legend>
        <div class="choix-grille">
          ${familles.map((f, i) => radio('projet', f.nom, f.nom, i === 0))}
          ${radio('projet', c.s('contact.autre'), c.t('contact.autre'))}
        </div>
        <p class="champ-erreur" data-erreur-groupe hidden>${c.t('contact.erreurChoix')}</p>
      </fieldset>
      <fieldset class="etape" data-etape="2" hidden>
        <legend>${c.t('contact.e2')}</legend>
        <div class="champ"><label for="f-commune">${c.t('contact.commune')}</label><input id="f-commune" name="commune" type="text" autocomplete="address-level2" required aria-describedby="f-commune-aide"><p id="f-commune-aide" class="champ-aide">${c.t('contact.communeAide')}</p></div>
        <p class="sous-legende">${c.t('contact.type')}</p>
        <div class="choix-grille choix-grille--2">${radio('type', c.s('contact.neuf'), c.t('contact.neuf'))}${radio('type', c.s('contact.renovation'), c.t('contact.renovation'))}</div>
        <p class="sous-legende">${c.t('contact.architecte')}</p>
        <div class="choix-grille choix-grille--3">${radio('architecte', c.s('contact.oui'), c.t('contact.oui'))}${radio('architecte', c.s('contact.non'), c.t('contact.non'))}${radio('architecte', c.s('contact.nsp'), c.t('contact.nsp'))}</div>
      </fieldset>
      <fieldset class="etape" data-etape="3" hidden>
        <legend>${c.t('contact.e3')}</legend>
        <div class="champ"><label for="f-description">${c.t('contact.description')}</label><textarea id="f-description" name="description" rows="5" required aria-describedby="f-description-aide"></textarea><p id="f-description-aide" class="champ-aide">${c.t('contact.descriptionAide')}</p></div>
        <label class="case"><input type="checkbox" name="plans" value="oui"><span>${c.t('contact.plans')}</span></label>
      </fieldset>
      <fieldset class="etape" data-etape="4" hidden>
        <legend>${c.t('contact.e4')}</legend>
        <div class="champ"><label for="f-nom">${c.t('contact.nom')}</label><input id="f-nom" name="nom" type="text" autocomplete="name" required></div>
        <div class="champ-ligne">
          <div class="champ"><label for="f-tel">${c.t('contact.telephone')}</label><input id="f-tel" name="telephone" type="tel" autocomplete="tel" inputmode="tel" required></div>
          <div class="champ"><label for="f-email">${c.t('contact.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        </div>
        <label class="case"><input type="checkbox" name="rappel" value="oui"><span>${c.t('contact.rappel')}</span></label>
        <p class="mention-donnees">${c.t('contact.donnees')} ${c.t('commun.confidentialite')} · ${c.t('commun.aCompleter')}.</p>
      </fieldset>
      <p class="etapes-actions">
        <button type="button" class="bouton bouton--contour" data-precedent hidden>${c.t('contact.precedent')}</button>
        <button type="button" class="bouton" data-suivant>${c.t('contact.suivant')} ${fleche}</button>
        <button type="submit" class="bouton" data-envoyer hidden>${c.t('contact.envoyer')}</button>
      </p>
      <p data-message-envoi data-texte="${c.s('contact.message')}" tabindex="-1" hidden>${c.t('contact.message')}</p>
    </form>
    <aside class="recap" aria-label="${c.s('contact.recap')}">
      <p class="recap-titre">${c.t('contact.recap')}</p>
      <div data-recap data-vide="${c.s('contact.recapVide')}"><p class="recap-vide">${c.t('contact.recapVide')}</p></div>
    </aside>
    <div class="demande-photo">${c.media({ nom: 'famille-escaliers', alt: '', classe: 'recap-media', sizes: '(max-width: 900px) 100vw, 26vw', attrs: 'data-anime="rideau"' })}</div>
  </div>
</section>

<section class="acces bande-acier" id="acces">
  <div class="conteneur acces-grille">
    <div>
      <p class="surtitre">${c.t('contact.accesSurtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.t('contact.accesTitre')}</h2>
      <p data-anime>${c.t('contact.accesTexte')}</p>
      <p data-anime>${c.lien('accueil', { ancre: 'carte', classe: 'lien-fleche', texte: html`${c.t('contact.voirCarte')} ${fleche}` })}</p>
    </div>
    ${carteProche(c)}
  </div>
</section>
`;
};
