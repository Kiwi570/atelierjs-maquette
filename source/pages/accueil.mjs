/* Accueil Atelier JS : direction « Du trait à la pièce ». */
import { html, brut } from '../../outils/gabarit.mjs';
import { carteChantiers } from '../gabarits/carte.mjs';
import { appelFinal, fleche, alt } from '../gabarits/blocs.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'accueil-ouverture-1280.webp' };


const RUBAN1 = ['interieurs-nestor-martin', 'verrieres-redoute', 'escaliers-viville', 'interieurs-vesqueville', 'escaliers-esch-sur-alzette', 'verrieres-paliseul', 'exterieurs-saint-hubert', 'interieurs-henzie', 'escaliers-awenne'];
const RUBAN2 = ['verrieres-hives', 'escaliers-thimister', 'interieurs-hives', 'objets-table-douglas', 'escaliers-habergy', 'interieurs-la-roche', 'verrieres-neufchateau', 'escaliers-strassen', 'interieurs-saint-leger'];

export default (c) => {
  const projets = c.donnees.realisations;
  const familleNom = Object.fromEntries(c.donnees.familles.map((f) => [f.cle, f.nom]));
  const nombre = (cle) => projets.filter((p) => p.famille === cle).length;
  return html`
<section class="ouv ecran" id="debut">
  <div class="ouv-texte">
    <p class="surtitre ouv-anime">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="ouv-titre" data-anime="gsap"><span class="ouv-l"><span class="ouv-ligne">${c.t('accueil.hero.titre1')}</span></span><span class="ouv-l"><span class="ouv-ligne accent">${c.t('accueil.hero.titre2')}</span></span></h1>
    <p class="ouv-intro ouv-anime masque-ecran-tres-bas">${c.t('accueil.hero.texte')}</p>
    <p class="ouv-actions ouv-anime">
      ${c.lien('contact', { ancre: 'demande', classe: 'bouton', texte: c.t('commun.parlerProjet'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('realisations', { classe: 'lien-fleche', texte: html`${c.t('commun.voirRealisations')} ${fleche}` })}
    </p>
    <p class="ouv-info ouv-anime" data-info-cle><span>${c.t('accueil.hero.info')}</span> <a href="tel:${c.site.contact.telephoneLien}">${c.t('accueil.hero.telephone')}</a></p>
  </div>
  <div class="ouv-visuel" data-iris-centre data-loupe data-effet="loupe" data-grille="manipuler">
    ${c.media({ nom: 'accueil-ouverture-trait', alt: '', cadrage: '50% 46%', priorite: true, classe: 'ouv-media ouv-trait', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-fx="parallaxe" data-fx-force="7" aria-hidden="true"' })}
    ${c.media({ nom: 'accueil-ouverture', alt: alt(c, 'accueil-ouverture'), cadrage: '50% 46%', priorite: true, classe: 'ouv-media ouv-piece', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-fx="parallaxe" data-fx-force="7"' })}
    <span class="loupe-cadre" aria-hidden="true"><span class="loupe-anneau"><i></i><i></i><i></i><i></i></span></span>
    <p class="loupe-aide" aria-hidden="true"><span class="loupe-aide-souris">${c.t('accueil.hero.loupeSouris')}</span><span class="loupe-aide-doigt">${c.t('accueil.hero.loupeDoigt')}</span></p>
    <span class="cadre-trace" aria-hidden="true"><i class="ct ct--h" data-effet="trait"></i><i class="ct ct--d"></i><i class="ct ct--b"></i><i class="ct ct--g"></i></span>
    <span class="cote cote--h" aria-hidden="true"><span class="cote-repere"></span></span><span class="cote cote--v" aria-hidden="true"><span class="cote-repere"></span></span>
    <p class="ouv-legende">${c.t('accueil.hero.legende')}</p>
  </div>
</section>

<section class="vision conteneur" id="vision">
  <div class="vision-tete">
    <div>
      <p class="surtitre">${c.t('accueil.vision.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.vision.titre')}</h2>
    </div>
    <div class="vision-cote">
      <p class="vision-texte" data-anime>${c.t('accueil.vision.texte')}</p>
      <p data-anime>${c.lien('atelier', { classe: 'lien-fleche', texte: html`${c.t('accueil.vision.lien')} ${fleche}` })}</p>
    </div>
  </div>
  <ul class="matieres" data-anime="cascade">
    ${[['bois', 'matiere-chene'], ['acier', 'matiere-acier'], ['pierre', 'matiere-pierre']].map(([k, img], i) => html`<li class="matiere matiere--${i + 1}">
      <div class="matiere-cadre">
        ${c.media({ nom: img, alt: alt(c, img), classe: 'matiere-media', sizes: '(max-width: 760px) 92vw, 31vw', attrs: `data-fx="parallaxe" data-fx-force="${6 + i * 3}"` })}
        <h3 class="matiere-nom">${c.t(`accueil.vision.${k}Titre`)}</h3>
      </div>
      <p>${c.t(`accueil.vision.${k}Texte`)}</p>
    </li>`)}
  </ul>
</section>

<section class="familles" id="familles">
  <div class="conteneur familles-tete">
    <div>
      <p class="surtitre">${c.t('accueil.familles.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.familles.titre')}</h2>
    </div>
    <p class="familles-texte" data-anime>${c.t('accueil.familles.texte')}</p>
  </div>
  <ul class="conteneur familles-grille">
    ${c.donnees.familles.map((f, i) => html`<li class="famille" style="--i:${i}">
      <a class="famille-lien" href="${c.url('realisations', '', 'famille=' + f.cle)}" data-libelle="${c.libelle('realisations')}">
        ${c.media({ nom: f.image, alt: '', classe: 'famille-media', sizes: '(max-width: 760px) 50vw, 31vw', attrs: `data-anime="rideau" style="--delai:${(i % 3) * 0.12}s"` })}
        <span class="famille-nombre">${c.t('accueil.familles.nombre', { n: nombre(f.cle) })}</span>
        <span class="famille-nom">${f.nom} ${fleche}</span>
        <span class="famille-ligne">${f.ligne}</span>
      </a>
    </li>`)}
  </ul>
</section>

<section class="escalier-plein" data-fx="plein-ecran" data-fx-depart="inset(18% 22% 18% 22% round 4px)" id="escalier" aria-labelledby="escalier-titre">
  <div data-collant>
    ${c.media({ nom: 'escalier-plein', alt: alt(c, 'escalier-plein'), cadrage: '53% 44%', sizes: '100vw', classe: 'ep-media' })}
    <p class="ep-mots" aria-hidden="true" data-audit-ignorer><span data-ep-mot="g">${c.t('accueil.escalier.mot1')}</span> <span data-ep-mot="d">${c.t('accueil.escalier.mot2')}</span></p>
    <div class="ep-apres" data-fx-apres>
      <h2 id="escalier-titre" class="ep-titre">${c.t('accueil.escalier.titre')}</h2>
      <p>${c.t('accueil.escalier.texte')}</p>
      <p class="ep-legende">${c.t('accueil.escalier.legende')}</p>
      ${c.lien('realisations', { params: 'famille=escaliers', classe: 'bouton bouton--clair', texte: c.t('accueil.escalier.lien') })}
    </div>
  </div>
</section>

<section class="methode bande-acier" id="methode">
  <div class="conteneur methode-grille">
    <div class="methode-texte">
      <p class="surtitre">${c.t('accueil.methode.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.methode.titre')}</h2>
      <p data-anime>${c.t('accueil.methode.texte')}</p>
      <ol class="etapes" data-anime="cascade">
        ${c.donnees.methode.map((e, i) => html`<li><span class="etape-n">${i + 1}</span><span class="etape-t">${e.titre}</span></li>`)}
      </ol>
      <p data-anime>${c.lien('atelier', { ancre: 'methode', classe: 'lien-fleche', texte: html`${c.t('accueil.methode.lien')} ${fleche}` })}</p>
    </div>
    <figure class="comparer" data-comparer>
      <figcaption class="comparer-titre">${c.t('accueil.methode.comparerTitre')}</figcaption>
      <div class="comparer-cadre">
        ${c.media({ nom: 'nollevaux-photo', alt: alt(c, 'nollevaux-photo'), classe: 'comparer-apres', sizes: '(max-width: 760px) 100vw, 52vw' })}
        <div class="comparer-avant" data-effet="avant-apres">
          ${c.media({ nom: 'nollevaux-3d', alt: alt(c, 'nollevaux-3d'), classe: 'comparer-media', sizes: '(max-width: 760px) 100vw, 52vw' })}
        </div>
        <span class="comparer-ligne" aria-hidden="true"><span class="comparer-poignee"></span></span>
        <span class="comparer-etiquette comparer-etiquette--avant" aria-hidden="true">${c.t('accueil.methode.avant')}</span>
        <span class="comparer-etiquette comparer-etiquette--apres" aria-hidden="true">${c.t('accueil.methode.apres')}</span>
        <input class="comparer-curseur" type="range" min="0" max="100" value="55" step="1" aria-label="${c.s('accueil.methode.comparerCurseur')}">
      </div>
      <p class="comparer-aide"><span class="aide-souris">${c.t('accueil.methode.comparerAide')}</span><span class="aide-tactile">${c.t('accueil.methode.comparerAideTactile')}</span></p>
      <p class="comparer-legende">${c.t('accueil.methode.legende')}</p>
    </figure>
  </div>
</section>

<section class="carte-section conteneur" id="carte">
  <div class="carte-texte">
    <p class="surtitre">${c.t('accueil.carte.surtitre')}</p>
    <h2 class="titre-section" data-anime="lignes">${c.t('accueil.carte.titre')}</h2>
    <p data-anime>${c.t('accueil.carte.texte')}</p>
    <p class="carte-aide" data-anime><span class="aide-souris">${c.t('accueil.carte.aide')}</span><span class="aide-tactile">${c.t('accueil.carte.aideTactile')}</span></p>
    <p class="carte-note">${c.t('accueil.carte.note')}</p>
  </div>
  ${carteChantiers(c)}
</section>

<section class="ruban-section" id="realisations-ruban" aria-labelledby="ruban-titre">
  <div class="conteneur ruban-tete">
    <div>
      <p class="surtitre">${c.t('accueil.ruban.surtitre')}</p>
      <h2 id="ruban-titre" class="titre-section" data-anime="lignes">${c.t('accueil.ruban.titre')}</h2>
    </div>
    <div class="ruban-cote">
      <p data-anime>${c.t('accueil.ruban.texte')}</p>
      <p data-anime>${c.lien('realisations', { classe: 'lien-fleche', texte: html`${c.t('accueil.ruban.lien')} ${fleche}` })}</p>
    </div>
  </div>
  <div class="ruban" data-ruban-photos data-ruban data-effet="ruban" aria-hidden="true">
    ${[RUBAN1, RUBAN2].map((ids, r) => html`<ul class="ruban-rangee" data-sens="${r ? -1 : 1}">
      ${ids.map((id) => projets.find((p) => p.id === id)).filter(Boolean).map((p) => html`<li class="ruban-carte"><a href="${c.url('realisations', p.id)}" tabindex="-1" data-libelle="${c.libelle('realisations')}">
        ${c.media({ nom: p.photos[0], alt: '', classe: 'ruban-media', sizes: '(max-width: 760px) 56vw, 30vw' })}
        <span class="ruban-nom">${p.titre}<span>${familleNom[p.famille]}</span></span></a></li>`)}
    </ul>`)}
  </div>
  <div class="conteneur partenaires" id="partenaires">
    <h2 class="partenaires-titre">${c.t('accueil.partenaires.titre')}</h2>
    <p class="partenaires-liste">${c.t('accueil.partenaires.liste')}</p>
  </div>
</section>

${appelFinal(c)}
`;
};

