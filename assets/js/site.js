/* Effets propres à Atelier JS (direction « Du trait à la pièce »). Le socle gère l'ouverture, le voile,
   l'en-tête, le menu, les mesures et la bibliothèque d'effets posés par attributs dans les pages.
   Effets du plan (data-effet) : trait, avant-apres, carte-chantiers, porte. */
import { demarrer, versObjet, suivre, lacher } from './socle/index.js?v=2';
window.atelierSuivre = suivre; window.atelierLacher = lacher;

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Premier écran de chaque page : un seul jeu d'animations, joué par l'intro ou à l'arrivée du voile. */
function premierEcran() {
  if (!gsap) return null;
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  $$('.ouv-titre, .po-titre').forEach((t) => t.classList.add('vu'));
  const lignes = $$('.ouv-ligne, .po-ligne');
  if (lignes.length) tl.fromTo(lignes, { yPercent: 112, y: 0 }, { yPercent: 0, y: 0, duration: 0.9, stagger: 0.11 }, 0);
  const autres = $$('.ouv-anime, .po-anime');
  if (autres.length) tl.fromTo(autres, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.07 }, 0.25);
  /* Le cadre se trace autour de la photo, comme sur un plan. */
  const h = $('.ct--h'), d = $('.ct--d'), b = $('.ct--b'), g = $('.ct--g');
  if (h) {
    tl.fromTo(h, { scaleX: 0, scaleY: 1 }, { scaleX: 1, scaleY: 1, duration: 0.45, ease: 'power2.inOut' }, 0.2)
      .fromTo(d, { scaleY: 0, scaleX: 1 }, { scaleY: 1, scaleX: 1, duration: 0.35, ease: 'power2.inOut' }, 0.62)
      .fromTo(b, { scaleX: 0, scaleY: 1 }, { scaleX: 1, scaleY: 1, duration: 0.45, ease: 'power2.inOut' }, 0.94)
      .fromTo(g, { scaleY: 0, scaleX: 1 }, { scaleY: 1, scaleX: 1, duration: 0.35, ease: 'power2.inOut' }, 1.36);
  }
  const cotes = $$('.cote--h, .cote--v');
  cotes.forEach((el) => tl.fromTo(el, el.classList.contains('cote--h') ? { scaleX: 0, scaleY: 1 } : { scaleY: 0, scaleX: 1 }, { scaleX: 1, scaleY: 1, duration: 0.7, ease: 'power2.out' }, 0.9));
  /* Après l'ouverture, la photo se resserre lentement et un repère parcourt la cote : le premier écran vit seul. */
  const pic = $('.ouv-media img');
  if (pic) tl.fromTo(pic, { scale: 1.07 }, { scale: 1, duration: 6, ease: 'power1.out' }, 0);
  const pt = $('.partage-trait');
  if (pt) tl.fromTo(pt, { scaleX: 0, scaleY: 1 }, { scaleX: 1, scaleY: 1, duration: 1.1, ease: 'power2.inOut' }, 0.3);
  const pv = $('.porte-vantail');
  if (pv) tl.fromTo(pv, { xPercent: matchMedia('(max-width: 760px)').matches ? -100 : -104, x: 0 }, { xPercent: 0, x: 0, duration: 1.4, ease: 'power3.inOut' }, 0);
  const rep = $('.cote-repere');
  if (rep) tl.fromTo(rep, { left: '0%' }, { left: '100%', duration: 3.2, ease: 'power1.inOut' }, 1.2);
  return tl;
}
function premierEcranFinal() {
  $$('.ouv-titre, .po-titre').forEach((t) => t.classList.add('vu'));
  if (!gsap) return;
  gsap.set('.ouv-ligne, .po-ligne', { yPercent: 0, y: 0 });
  gsap.set('.ouv-anime, .po-anime', { y: 0, opacity: 1 });
  gsap.set('.ct--h, .ct--b, .cote--h, .ct--d, .ct--g, .cote--v', { scaleX: 1, scaleY: 1 });
  gsap.set('.ouv-media img', { scale: 1 });
  gsap.set('.partage-trait', { scaleX: 1, scaleY: 1 });
  gsap.set('.porte-vantail', { xPercent: 0, x: 0 });
  gsap.set('.cote-repere', { left: '100%' });
}

/* ---------- Intro : le trait Corten écrit ATELIER JS, file en profil d'escalier, puis s'ouvre sur la page. */
function intro() {
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
  const lettres = $$('.intro-lettre'), marches = $('.intro-marches');
  const preparerTrait = (p) => { const L = p.getTotalLength(); p.style.strokeDasharray = `${L} ${L + 2}`; p.style.strokeDashoffset = L + 1; return L; };
  lettres.forEach(preparerTrait);
  if (marches) preparerTrait(marches);
  tl.to(lettres, { strokeDashoffset: 0, duration: 0.42, stagger: 0.075 }, 0.15);
  if (marches) tl.to(marches, { strokeDashoffset: 0, duration: 0.55, ease: 'power2.out' }, 0.7);
  tl.fromTo('.ouverture-ligne', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, 0.85)
    .to('.ouverture-ligne', { opacity: 0, duration: 0.2 }, 1.3);
  /* Le mot-symbole glisse au centre de la photo en se réduisant, puis s'efface juste avant que le panneau s'ouvre :
     le cercle s'ouvre sur un fond vide, jamais au milieu des lettres. */
  versObjet(tl, { a: 1.3, duree: 0.45, ouverture: 0.75, echelleMin: 0.45, echelleMax: 0.62 });
  const objet = $('[data-ouverture-objet]');
  if (objet) tl.fromTo(objet, { opacity: 1 }, { opacity: 0, duration: 0.16, ease: 'power1.in', immediateRender: false }, 1.6);
  /* Le premier écran se met en place pendant que le panneau s'ouvre, hors de la timeline (elle reste sous 3 s). */
  tl.call(() => premierEcran(), null, 1.75);
  return tl;
}

/* ---------- L'escalier en plein écran : les deux mots s'écartent et s'effacent avant l'arrivée de la carte de texte. */
function escalierMots() {
  const sec = $('.escalier-plein');
  if (!sec || !gsap || !window.ScrollTrigger) return;
  const g = $('[data-ep-mot="g"]', sec), d = $('[data-ep-mot="d"]', sec);
  if (!g || !d) return;
  gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true } })
    .fromTo(g, { xPercent: 0 }, { xPercent: -70, ease: 'power1.in', duration: 0.66 }, 0)
    .fromTo(d, { xPercent: 0 }, { xPercent: 70, ease: 'power1.in', duration: 0.66 }, 0)
    .fromTo([g, d], { autoAlpha: 1 }, { autoAlpha: 0, ease: 'none', duration: 0.22 }, 0.44)
    .set({}, {}, 1);
}

/* ---------- Ruban de réalisations : deux rangées de photos qui filent en sens opposés au défilement. */
function ruban() {
  const el = $('[data-ruban-photos]');
  if (!el || !gsap || !window.ScrollTrigger) return;
  $$('.ruban-rangee', el).forEach((r) => {
    const inverse = r.dataset.sens === '-1';
    const course = () => Math.max(0, r.scrollWidth - el.clientWidth) * 0.72;
    gsap.fromTo(r, { x: () => (inverse ? -course() : 0) }, {
      x: () => (inverse ? 0 : -course()), ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true },
    });
  });
}

/* ---------- Avant / après réel : la mise en situation 3D glisse sur la terrasse livrée. */
function comparer() {
  $$('[data-comparer]').forEach((fig) => {
    const cadre = $('.comparer-cadre', fig), curseur = $('.comparer-curseur', fig);
    if (!cadre || !curseur) return;
    const poser = (v) => { cadre.style.setProperty('--pos', v); curseur.value = Math.round(v); };
    let demo = null;
    const arreter = () => { if (demo) { demo.scrollTrigger && demo.scrollTrigger.kill(); demo.kill(); demo = null; } };
    curseur.addEventListener('input', () => { arreter(); poser(+curseur.value); });
    ['pointerdown', 'keydown', 'touchstart'].forEach((t) => curseur.addEventListener(t, arreter, { passive: true }));
    if (!gsap || !window.ScrollTrigger) return;
    const etat = { v: 92 };
    poser(92);
    demo = gsap.to(etat, {
      v: 14, ease: 'none', onUpdate: () => poser(etat.v),
      scrollTrigger: { trigger: cadre, start: 'top 85%', end: 'bottom 30%', scrub: 0.5 },
    });
  });
}

/* ---------- Carte des chantiers : les villages s'allument, la liste les montre sur la carte. */
function carte() {
  const svg = $('.carte-svg');
  if (!svg) return;
  const points = $$('.carte-point', svg), groupe = $('.carte-points', svg);
  const allumer = (nom, oui) => {
    points.forEach((p) => p.classList.toggle('actif', oui && p.dataset.village === nom));
    $$('.carte-village').forEach((b) => b.classList.toggle('actif', oui && b.dataset.village === nom));
  };
  $$('.carte-village').forEach((b) => {
    const nom = b.dataset.village;
    b.addEventListener('mouseenter', () => allumer(nom, true));
    b.addEventListener('mouseleave', () => allumer(nom, false));
    b.addEventListener('focus', () => allumer(nom, true));
    b.addEventListener('blur', () => allumer(nom, false));
    b.addEventListener('click', () => allumer(nom, true));
  });
  if (!gsap || !window.ScrollTrigger || !groupe) return;
  gsap.fromTo(groupe, { opacity: 0.25 }, { opacity: 1, ease: 'none', scrollTrigger: { trigger: svg, start: 'top 80%', end: 'center 55%', scrub: 0.5 } });
  gsap.fromTo(points, { scale: 0 }, { scale: 1, ease: 'back.out(2.5)', duration: 0.5, stagger: 0.05, scrollTrigger: { trigger: svg, start: 'top 70%', once: true } });
}


/* ---------- Réalisations : rangée qui glisse au défilement (alignée à l'arrivée, elle part au premier défilement), filtres gardés dans l'adresse, visionneuse. */
function rangee() {
  const piste = $('.rangee-piste');
  if (!piste || !gsap || !window.ScrollTrigger) return;
  gsap.matchMedia().add('(min-width: 761px)', () => {
    const distance = () => Math.max(0, piste.scrollWidth - piste.parentElement.clientWidth);
    const tw = gsap.fromTo(piste, { x: 0 }, { x: () => -distance() * 0.55, ease: 'none', scrollTrigger: { trigger: piste.parentElement, start: 0, end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true } });
    return () => tw.scrollTrigger && tw.scrollTrigger.kill();
  });
}
function filtres() {
  const boutons = $$('[data-filtre]'), grille = $('[data-grille-projets]'), compte = $('[data-compte]');
  if (!boutons.length || !grille) return;
  const projets = $$('.projet', grille);
  const appliquer = (cle, garder) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === cle)));
    const avant = grille.offsetHeight;
    let n = 0;
    projets.forEach((p) => { const ok = !cle || p.dataset.famille === cle; p.hidden = !ok; if (ok) n++; });
    if (compte) compte.textContent = n === 1 ? compte.dataset.modeleUn : compte.dataset.modele.replace('{n}', n);
    if (gsap) gsap.fromTo(projets.filter((p) => !p.hidden), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.03, ease: 'power2.out', clearProps: 'opacity,transform' });
    $$('[data-anime="rideau"]', grille).forEach((f) => f.classList.add('vu', 'fx-fini'));
    if (garder) {
      const u = new URL(location.href);
      if (cle) u.searchParams.set('famille', cle); else u.searchParams.delete('famille');
      history.replaceState(history.state, '', u);
    }
    /* La liste raccourcie : on revient en haut de la grille, sans saut de page vide. */
    if (garder && grille.offsetHeight < avant && grille.getBoundingClientRect().top < 0) window.scrollTo({ top: grille.getBoundingClientRect().top + scrollY - 140, behavior: 'instant' });
    window.ScrollTrigger && window.ScrollTrigger.refresh();
  };
  boutons.forEach((b) => b.addEventListener('click', () => appliquer(b.dataset.filtre, true)));
  const depart = new URLSearchParams(location.search).get('famille');
  if (depart && boutons.some((b) => b.dataset.filtre === depart)) appliquer(depart, false);
}
function visionneuse() {
  const v = $('[data-visionneuse]'), donnees = $('#galeries');
  if (!v || !donnees) return;
  const { galeries, projets } = JSON.parse(donnees.textContent);
  const fig = $('.vis-figure', v);
  const img = document.createElement('img'); img.className = 'vis-img'; img.decoding = 'async';
  const titre = $('.vis-titre', v), texte = $('.vis-texte', v), compte = $('.vis-compte', v), lien = $('[data-vis-projet]', v);
  let id = null, i = 0, retour = null;
  const montrer = () => {
    const g = galeries[id], ph = g[i];
    if (!img.isConnected) fig.prepend(img);
    img.src = ph.src; img.srcset = ph.srcset; img.sizes = '(max-width: 760px) 100vw, 80vw';
    img.width = ph.w; img.height = ph.h; img.alt = ph.alt || projets[id].titre;
    titre.textContent = projets[id].titre + (projets[id].lieu && projets[id].lieu !== projets[id].titre ? ' · ' + projets[id].lieu : '');
    texte.textContent = projets[id].legende;
    compte.textContent = compte.dataset.modele.replace('{i}', i + 1).replace('{n}', g.length);
    /* Un projet comme celui-ci : la demande s'ouvre avec la famille déjà choisie. */
    if (lien) { const u = new URL(lien.dataset.base, location.href); if (projets[id].famille) u.searchParams.set('projet', projets[id].famille); lien.href = u.pathname + u.search + u.hash; }
    $('.vis-prec', v).hidden = $('.vis-suiv', v).hidden = g.length < 2;
    if (gsap) gsap.fromTo(img, { opacity: 0.2, scale: 0.985 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'power2.out' });
    /* La photo suivante est chargée d'avance. */
    const n = g[(i + 1) % g.length]; if (n) { const pre = new Image(); pre.srcset = n.srcset; pre.sizes = img.sizes; }
  };
  const ouvrir = (nid, depuis) => {
    if (!galeries[nid] || !galeries[nid].length) return;
    id = nid; i = 0; retour = depuis || document.activeElement;
    v.hidden = false; document.documentElement.classList.add('vis-ouverte');
    montrer();
    if (window.atelierSuivre) window.atelierSuivre(v);
    $('.vis-fermer', v).focus();
    history.replaceState(history.state, '', '#' + nid);
  };
  const fermer = () => {
    v.hidden = true; document.documentElement.classList.remove('vis-ouverte');
    img.remove();
    if (window.atelierLacher) window.atelierLacher(v);
    history.replaceState(history.state, '', location.pathname + location.search);
    if (retour && retour.focus) retour.focus();
  };
  const aller = (d) => { const g = galeries[id]; i = (i + d + g.length) % g.length; montrer(); };
  $$('[data-ouvrir]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); ouvrir(b.dataset.ouvrir, b); }));
  $('.vis-fermer', v).addEventListener('click', fermer);
  $('.vis-prec', v).addEventListener('click', () => aller(-1));
  $('.vis-suiv', v).addEventListener('click', () => aller(1));
  v.addEventListener('click', (e) => { if (e.target === v || e.target.classList.contains('vis-scene')) fermer(); });
  v.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); fermer(); }
    else if (e.key === 'ArrowLeft') aller(-1);
    else if (e.key === 'ArrowRight') aller(1);
    else if (e.key === 'Tab') {
      const f = $$('button:not([hidden]), a[href]', v); const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
  });
  let x0 = null;
  v.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  v.addEventListener('touchend', (e) => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 45) aller(dx < 0 ? 1 : -1); x0 = null; });
  /* Lien direct vers une réalisation : elle s'ouvre. */
  const h = decodeURIComponent(location.hash.slice(1));
  if (h && galeries[h]) setTimeout(() => ouvrir(h, $(`#${CSS.escape(h)} .projet-bouton`)), 400);
}

/* ---------- Savoir-faire : sur téléphone, les longues listes de prestations sont repliées à quatre lignes. */
function deplier() {
  const boutons = $$('[data-deplier]');
  if (!boutons.length) return;
  const mq = matchMedia('(max-width: 760px)');
  const poser = (b, ouvert) => {
    const l = document.getElementById(b.getAttribute('aria-controls'));
    if (l) l.classList.toggle('repliee', !ouvert);
    b.setAttribute('aria-expanded', String(ouvert));
    b.textContent = ouvert ? b.dataset.moins : b.dataset.plus;
  };
  const appliquer = () => boutons.forEach((b) => { b.hidden = !mq.matches; poser(b, !mq.matches); });
  boutons.forEach((b) => b.addEventListener('click', () => { poser(b, b.getAttribute('aria-expanded') !== 'true'); window.ScrollTrigger && window.ScrollTrigger.refresh(); }));
  mq.addEventListener('change', appliquer);
  appliquer();
}

/* ---------- L'atelier : la frise se remplit au défilement, chaque étape s'allume à son passage. */
function frise() {
  const f = $('[data-frise]');
  if (!f || !gsap || !window.ScrollTrigger) return;
  const remplie = $('.frise-remplie', f), etapes = $$('.frise-etape', f);
  gsap.fromTo(remplie, { scaleY: 0, scaleX: 1 }, { scaleY: 1, scaleX: 1, ease: 'none', scrollTrigger: { trigger: f, start: 'top 60%', end: 'bottom 60%', scrub: 0.4 } });
  etapes.forEach((e) => window.ScrollTrigger.create({ trigger: e, start: 'top 62%', onEnter: () => e.classList.add('allumee'), onLeaveBack: () => e.classList.remove('allumee') }));
}

/* ---------- Contact : la porte coulissante découvre les interlocuteurs ; demande en quatre étapes. */
function porteDefilement() {
  const v = $('.porte-vantail');
  if (!v || !gsap || !window.ScrollTrigger) return;
  /* Au défilement, le vantail continue de coulisser sur son rail. */
  gsap.fromTo(v, { x: 0 }, { x: () => (matchMedia('(max-width: 760px)').matches ? 0 : v.clientWidth * 0.18), ease: 'none', scrollTrigger: { trigger: v.parentElement, start: 'top top', end: 'bottom top', scrub: 0.5, invalidateOnRefresh: true } });
  gsap.fromTo($('.porte-media img', v), { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: v.parentElement, start: 'top top', end: 'bottom top', scrub: 0.5 } });
}
function demande() {
  const f = $('[data-etapes]');
  if (!f) return;
  const etapes = $$('[data-etape]', f), n = etapes.length;
  const prec = $('[data-precedent]', f), suiv = $('[data-suivant]', f), env = $('[data-envoyer]', f);
  const texte = $('[data-etape-texte]', f), barre = $('.etapes-barre span', f), recap = $('[data-recap]');
  let i = 0;
  const msgReq = 'Ce champ est nécessaire.', msgChoix = 'Choisissez une réponse.';
  const valide = () => {
    let ok = true, premier = null;
    const e = etapes[i];
    $$('input[required], textarea[required]', e).forEach((c) => {
      if (c.type === 'radio') {
        const groupe = $$(`input[name="${c.name}"]`, e), err = $('[data-erreur-groupe]', e);
        const bon = groupe.some((g) => g.checked);
        if (err) err.hidden = bon;
        if (!bon) { ok = false; premier = premier || groupe[0]; }
        return;
      }
      const v = c.value.trim();
      let m = '';
      if (!v) m = msgReq;
      else if (c.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) m = 'Cette adresse e-mail semble incomplète.';
      else if (c.type === 'tel' && v.replace(/\D/g, '').length < 9) m = 'Ce numéro semble incomplet.';
      const id = 'erreur-' + c.id; let p = document.getElementById(id);
      if (m) {
        if (!p) { p = document.createElement('p'); p.id = id; p.className = 'champ-erreur'; p.setAttribute('aria-live', 'polite'); c.closest('.champ').appendChild(p); c.setAttribute('aria-describedby', [c.getAttribute('aria-describedby'), id].filter(Boolean).join(' ')); }
        p.textContent = m; c.setAttribute('aria-invalid', 'true'); ok = false; premier = premier || c;
      } else if (p) { p.textContent = ''; c.removeAttribute('aria-invalid'); }
    });
    if (premier) premier.focus();
    return ok;
  };
  const majRecap = () => {
    if (!recap) return;
    const d = new FormData(f), lignes = [];
    const lib = { projet: 'Projet', commune: 'Lieu', type: 'Chantier', architecte: 'Architecte', description: 'En quelques mots', nom: 'Nom', telephone: 'Téléphone', email: 'E-mail' };
    for (const [k, l] of Object.entries(lib)) { const v = (d.get(k) || '').toString().trim(); if (v) lignes.push([l, v.length > 90 ? v.slice(0, 90) + '…' : v]); }
    if (!lignes.length) { recap.replaceChildren(Object.assign(document.createElement('p'), { className: 'recap-vide', textContent: recap.dataset.vide })); return; }
    const dl = document.createElement('dl');
    lignes.forEach(([l, v]) => { const dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = l; dd.textContent = v; dl.append(dt, dd); });
    recap.replaceChildren(dl);
  };
  const montrer = (j, focus) => {
    const avant = f.offsetHeight;
    etapes.forEach((e, k) => { e.hidden = k !== j; });
    i = j;
    prec.hidden = i === 0; suiv.hidden = i === n - 1; env.hidden = i !== n - 1;
    texte.textContent = texte.dataset.modele.replace('{i}', i + 1).replace('{n}', n);
    barre.style.transform = `scaleX(${(i + 1) / n})`;
    if (gsap) gsap.fromTo(f, { height: avant }, { height: f.scrollHeight, duration: 0.35, ease: 'power2.out', clearProps: 'height' });
    if (focus) { const l = $('legend', etapes[i]); if (l) { l.tabIndex = -1; l.focus(); } }
    window.ScrollTrigger && window.ScrollTrigger.refresh();
  };
  suiv.addEventListener('click', () => { if (valide()) montrer(i + 1, true); });
  prec.addEventListener('click', () => montrer(i - 1, true));
  f.addEventListener('input', majRecap); f.addEventListener('change', majRecap);
  f.addEventListener('submit', (e) => { if (!valide()) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  majRecap();
  montrer(0, false);
  photoProjet(f);
  tampon(f);
}

/* La photo de côté suit le projet choisi : la nouvelle glisse par-dessus l'ancienne, la légende suit. */
function photoProjet(f) {
  const dp = $('[data-dp]');
  if (!dp) return;
  const photos = $$('[data-dp-photo]', dp), defaut = $('[data-dp-defaut]', dp);
  const nomEl = $('[data-dp-nom]', dp), ligneEl = $('[data-dp-ligne]', dp);
  let lignes = {};
  try { lignes = JSON.parse($('#dp-lignes').textContent); } catch (e) { /* légende par défaut */ }
  let courant = null, minuterie = 0;
  const montrer = (nom) => {
    const cible = photos.find((p) => p.dataset.dpPhoto === nom) || defaut;
    if (!cible || cible === courant) return;
    clearTimeout(minuterie);
    photos.forEach((p) => p.classList.remove('sortant'));
    const ancien = courant;
    if (ancien) { ancien.classList.remove('actif'); ancien.classList.add('sortant'); }
    cible.classList.add('actif');
    courant = cible;
    minuterie = setTimeout(() => ancien && ancien.classList.remove('sortant'), 800);
    nomEl.textContent = nom || nomEl.dataset.defaut;
    ligneEl.textContent = lignes[nom] || ligneEl.dataset.defaut;
  };
  const choisi = () => { const r = $('input[name="projet"]:checked', f); return r ? r.value : ''; };
  f.addEventListener('change', (e) => { if (e.target.name === 'projet') montrer(e.target.value); });
  /* Choix venu de l'adresse (?projet=…) : posé par le socle au chargement. */
  montrer(choisi());
  setTimeout(() => montrer(choisi()), 0);
}

/* À l'envoi réussi, un tampon « Demande reçue » se trace au trait Corten. */
function tampon(f) {
  const t = $('[data-tampon]'), msg = $('[data-message-envoi]', f);
  if (!t || !msg) return;
  f.addEventListener('submit', () => setTimeout(() => {
    if (msg.hidden || !t.hidden) return;
    const d = $('[data-tampon-date]', t);
    if (d) d.textContent = new Date().toLocaleDateString('fr-BE', { day: '2-digit', month: '2-digit', year: 'numeric' });
    /* Sur téléphone, le tampon se pose dans le formulaire, juste au-dessus du message. */
    if (matchMedia('(max-width: 900px)').matches) { t.classList.add('tampon--bloc'); msg.before(t); }
    t.hidden = false;
    if (!gsap) return;
    const traits = $$('rect', t);
    traits.forEach((r) => { const L = r.getTotalLength(); r.style.strokeDasharray = `${L}`; r.style.strokeDashoffset = `${L}`; });
    gsap.timeline()
      .fromTo(t, { opacity: 0, scale: 1.6, rotation: -10 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.42, ease: 'back.out(1.7)' })
      .to(traits, { strokeDashoffset: 0, duration: 0.7, stagger: 0.12, ease: 'power2.inOut' }, 0.1);
  }, 0));
}

demarrer({
  preparer() {
    [escalierMots, ruban, comparer, carte, rangee, filtres, visionneuse, deplier, frise, porteDefilement, demande].forEach((f) => { try { f(); } catch (e) { console.error('[atelierjs]', f.name, e); } });
  },
  jouer() {
    if (!gsap) return null;
    return intro();
  },
  etatFinal() {
    premierEcranFinal();
  },
  arrivee() {
    if (!gsap) return;
    const tl = premierEcran();
    if (tl) tl.delay(0.1);
  },
});
