/* Parcours propres à Atelier JS : filtres des réalisations (gardés dans l'adresse), visionneuse (clavier, lien direct),
   demande de projet en quatre étapes (préremplie, erreurs, récapitulatif, envoi simulé), carte des chantiers. */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  for (const taille of ['1366×768', '390×844']) {
    const { ctx, page } = await contexte({ taille: T(taille) });
    try {
      /* Filtres : nombre de cartes, compteur, adresse. */
      await page.goto(BASE + '/realisations?famille=escaliers', { waitUntil: 'load' });
      await attendrePret(page);
      const n = await page.$$eval('.projet:not([hidden])', (l) => l.length);
      if (n !== 10) R.echec('filtres', `famille=escaliers : ${n} cartes au lieu de 10`, { page: '/realisations', taille });
      await page.click('[data-filtre="verrieres"]');
      await attendre(500);
      const v = await page.$$eval('.projet:not([hidden])', (l) => l.length);
      if (v !== 6) R.echec('filtres', `Verrières : ${v} cartes au lieu de 6`, { page: '/realisations', taille });
      if (!page.url().includes('famille=verrieres')) R.echec('filtres', 'le filtre n’est pas gardé dans l’adresse', { page: '/realisations', taille });
      const compte = await page.textContent('[data-compte]');
      if (!/6/.test(compte)) R.echec('filtres', `compteur « ${compte} » au lieu de 6`, { page: '/realisations', taille });
      /* Visionneuse : ouverture, flèches, Échap, focus rendu. */
      await page.click('#verrieres-vesqueville .projet-bouton');
      await attendre(600);
      if (!(await page.isVisible('[data-visionneuse]'))) R.echec('visionneuse', 'ne s’ouvre pas au clic', { page: '/realisations', taille });
      const avant = await page.textContent('.vis-compte');
      await page.keyboard.press('ArrowRight');
      await attendre(300);
      if ((await page.textContent('.vis-compte')) === avant) R.echec('visionneuse', 'la flèche du clavier ne change pas de photo', { page: '/realisations', taille });
      const boite = await page.$eval('.vis-img', (i) => { const r = i.getBoundingClientRect(); return { b: r.bottom, h: innerHeight, l: r.left, r: r.right, w: innerWidth }; });
      if (boite.b > boite.h + 1 || boite.l < -1 || boite.r > boite.w + 1) R.echec('visionneuse', 'la photo dépasse de l’écran', { page: '/realisations', taille });
      await page.keyboard.press('Escape');
      await attendre(300);
      if (await page.isVisible('[data-visionneuse]')) R.echec('visionneuse', 'Échap ne la ferme pas', { page: '/realisations', taille });
      const focus = await page.evaluate(() => document.activeElement && document.activeElement.closest('#verrieres-vesqueville') !== null);
      if (!focus) R.regarder('visionneuse', 'le focus ne revient pas sur la carte ouverte', { page: '/realisations', taille });
      /* Lien direct vers une réalisation. */
      await page.goto(BASE + '/realisations#exterieurs-nassogne', { waitUntil: 'load' });
      await attendrePret(page);
      await attendre(900);
      const titre = (await page.isVisible('[data-visionneuse]')) ? await page.textContent('.vis-titre') : '';
      if (!/Nassogne/.test(titre)) R.echec('liens profonds', 'le lien #exterieurs-nassogne n’ouvre pas la réalisation', { page: '/realisations', taille });

      /* Demande de projet : préremplie par l'adresse, erreurs, récapitulatif, envoi simulé sans double envoi. */
      await page.goto(BASE + '/contact?projet=Escaliers', { waitUntil: 'load' });
      await attendrePret(page);
      if (!(await page.$eval('input[name=projet][value="Escaliers"]', (e) => e.checked))) R.echec('formulaire', 'le choix venu de l’adresse n’est pas prérempli', { page: '/contact', taille });
      await page.click('[data-suivant]');
      await attendre(450);
      await page.click('[data-suivant]');
      await attendre(300);
      if (!(await page.$('#f-commune[aria-invalid="true"]'))) R.echec('formulaire', 'pas d’erreur sur la commune vide', { page: '/contact', taille });
      await page.fill('#f-commune', 'Libramont');
      await page.click('[data-suivant]'); await attendre(450);
      await page.fill('#f-description', 'Un escalier en chêne et acier');
      await page.click('[data-suivant]'); await attendre(450);
      await page.fill('#f-nom', 'Essai'); await page.fill('#f-tel', '061'); await page.fill('#f-email', 'essai@exemple.be');
      await page.click('[data-envoyer]'); await attendre(300);
      if (await page.isVisible('[data-message-envoi]')) R.echec('formulaire', 'un téléphone incomplet est accepté', { page: '/contact', taille });
      await page.fill('#f-tel', '0470 12 34 56');
      const recap = await page.textContent('[data-recap]');
      if (!/Libramont/.test(recap) || !/Escaliers/.test(recap)) R.echec('formulaire', 'le récapitulatif ne suit pas les étapes', { page: '/contact', taille });
      await page.click('[data-envoyer]'); await attendre(300);
      await page.click('[data-envoyer]', { force: true, trial: false }).catch(() => {});
      if (!(await page.isVisible('[data-message-envoi]'))) R.echec('formulaire', 'le message « simulé » n’apparaît pas', { page: '/contact', taille });
      if (!(await page.$eval('[data-envoyer]', (b) => b.disabled))) R.echec('formulaire', 'double envoi possible', { page: '/contact', taille });

      /* Carte des chantiers : un village de la liste s'allume sur la carte. */
      await page.goto(BASE + '/', { waitUntil: 'load' });
      await attendrePret(page);
      await page.evaluate(() => document.getElementById('carte').scrollIntoView());
      await attendre(800);
      await page.click('.carte-village[data-village="Hives"]');
      await attendre(200);
      const allume = await page.$$eval('.carte-point.actif', (l) => l.map((x) => x.dataset.village));
      if (!allume.includes('Hives')) R.echec('carte', 'le village choisi ne s’allume pas sur la carte', { page: '/', taille });
    } finally { await ctx.close(); }
  }
}
