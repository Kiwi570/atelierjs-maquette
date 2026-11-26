/* Carte des chantiers : villages des réalisations autour de l'atelier de Saint-Hubert (positions approximatives).
   Le SVG est écrit à la génération : traits depuis l'atelier (data-fx="trace"), anneaux de distance, points.
   La liste à côté donne chaque village et sa distance ; survol, focus ou toucher allument le point (site.js). */
import { html, brut } from '../../outils/gabarit.mjs';

const W = 600, H = 870, LON0 = 4.85, LAT0 = 50.72, K = 669, COS = Math.cos((50.1 * Math.PI) / 180);
const xy = (v) => [Math.round((v.lon - LON0) * COS * K * 10) / 10, Math.round((LAT0 - v.lat) * K * 10) / 10];
function km(a, b) {
  const R = 6371, r = Math.PI / 180;
  const d1 = (b.lat - a.lat) * r, d2 = (b.lon - a.lon) * r;
  const h = Math.sin(d1 / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(d2 / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.sqrt(h)));
}
/* Étiquettes posées sur la carte : seulement là où elles ne se gênent pas. */
const ETIQUETTES = { 'Saint-Hubert': 'g', Thimister: 'g', Wierde: 'd', Hives: 'd', Paliseul: 'g', 'Neufchâteau': 'd', 'Saint-Léger': 'g', Luxembourg: 'd', 'Esch-sur-Alzette': 'd' };

export function carteChantiers(c) {
  const villages = c.donnees.chantiers;
  const atelier = villages.find((v) => v.atelier);
  const [ax, ay] = xy(atelier);
  const autres = villages.filter((v) => !v.atelier).map((v) => ({ ...v, d: km(atelier, v), p: xy(v) })).sort((a, b) => a.d - b.d);
  const pxKm = K / 111.2;
  const groupes = [
    { titre: c.s('accueil.carte.autour'), liste: autres.filter((v) => v.d <= 25) },
    { titre: c.s('accueil.carte.ardenne'), liste: autres.filter((v) => v.d > 25 && !v.pays) },
    { titre: c.s('accueil.carte.luxembourg'), liste: autres.filter((v) => v.pays === 'lu') },
  ];
  const etiquette = (nom, [x, y], cote, cls = '') => {
    const l = nom.length * 8.6;
    let g = cote === 'g';
    if (g && x - 10 - l < 4) g = false;
    if (!g && x + 10 + l > W - 4) g = true;
    return html`<text class="carte-etiquette ${cls}" x="${g ? x - 10 : x + 10}" y="${y + 5}" text-anchor="${g ? 'end' : 'start'}">${nom}</text>`;
  };
  return html`<div class="carte-bloc">
  <figure class="carte-figure">
    <svg class="carte-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${c.s('accueil.carte.alt')}" data-fx="trace">
      <g class="carte-anneaux" aria-hidden="true">
        ${[25, 50, 75].map((n) => html`<circle cx="${ax}" cy="${ay}" r="${Math.round(n * pxKm)}"/>${ay - n * pxKm - 6 > 20 ? html`<text class="carte-anneau" x="${ax + 6}" y="${Math.round(ay - n * pxKm - 6)}">${c.t('accueil.carte.anneau', { n })}</text>` : ''}`)}
      </g>
      <g class="carte-traits" aria-hidden="true">
        ${autres.map((v) => html`<path data-fx-trait d="M${ax} ${ay} L${v.p[0]} ${v.p[1]}"/>`)}
      </g>
      <g class="carte-points" data-effet="carte-chantiers">
        ${autres.map((v) => html`<circle class="carte-point" data-village="${v.nom}" cx="${v.p[0]}" cy="${v.p[1]}" r="7"><title>${c.s('accueil.carte.distance', { nom: v.nom, d: v.d })}</title></circle>`)}
        <rect class="carte-atelier" x="${ax - 11}" y="${ay - 11}" width="22" height="22"><title>${c.s('accueil.carte.atelier')} · Saint-Hubert</title></rect>
      </g>
      <g class="carte-etiquettes" aria-hidden="true">
        ${autres.filter((v) => ETIQUETTES[v.nom]).map((v) => etiquette(v.nom, v.p, ETIQUETTES[v.nom]))}
        ${etiquette('Saint-Hubert', [ax, ay], 'g', 'carte-etiquette--atelier')}
        <text class="carte-pays" x="${W - 16}" y="${H - 22}" text-anchor="end">${c.t('accueil.carte.luxembourg')}</text>
        <text class="carte-pays" x="16" y="34">${c.t('accueil.carte.belgique')}</text>
      </g>
    </svg>
  </figure>
  <div class="carte-liste">
    ${groupes.filter((g) => g.liste.length).map((g) => html`<div class="carte-groupe">
      <h3>${g.titre}</h3>
      <ul>${g.liste.map((v) => html`<li><button type="button" class="carte-village" data-village="${v.nom}"><span>${v.nom}</span><span class="carte-km">${v.d} km</span></button></li>`)}</ul>
    </div>`)}
  </div>
</div>`;
}
/* Autour de l'atelier : les villages de chantier à moins de 25 km, à l'échelle, pour la page Contact. */
export function carteProche(c) {
  const villages = c.donnees.chantiers, atelier = villages.find((v) => v.atelier);
  const proches = villages.filter((v) => !v.atelier).map((v) => ({ ...v, d: km(atelier, v) })).filter((v) => v.d <= 25);
  const cx = 300, cy = 215;
  const pos = (v) => [Math.round(cx + (v.lon - atelier.lon) * COS * K * 1.5), Math.round(cy + (atelier.lat - v.lat) * K * 1.5)];
  const pxKm = (K / 111.2) * 1.5;
  return html`<figure class="acces-carte">
  <svg viewBox="0 0 600 440" role="img" aria-label="${c.s('contact.carteTitre')}" data-fx="trace" fill="none">
    ${[10, 20].map((n) => html`<circle class="ac-anneau" cx="${cx}" cy="${cy}" r="${Math.round(n * pxKm)}"/><text class="ac-km" x="${cx + 6}" y="${Math.round(cy - n * pxKm - 6)}">${n} km</text>`)}
    ${proches.map((v) => { const [x, y] = pos(v); return html`<path data-fx-trait d="M${cx} ${cy} L${x} ${y}"/>`; })}
    ${proches.map((v) => { const [x, y] = pos(v); const t = `${v.nom} · ${v.d} km`, l = t.length * 8.4; let g = x < cx; if (g && x - 10 - l < 4) g = false; if (!g && x + 10 + l > 596) g = true; return html`<circle class="ac-point" cx="${x}" cy="${y}" r="6"/><text class="ac-nom" x="${g ? x - 10 : x + 10}" y="${y + 5}" text-anchor="${g ? 'end' : 'start'}">${t}</text>`; })}
    <rect class="ac-atelier" x="${cx - 10}" y="${cy - 10}" width="20" height="20"/>
    <text class="ac-nom ac-nom--atelier" x="${cx - 14}" y="${cy + 34}" text-anchor="end">${c.t('accueil.carte.atelier')} · Saint-Hubert</text>
  </svg>
  <figcaption>${c.site.contact.adresse}</figcaption>
</figure>`;
}
export { brut };
