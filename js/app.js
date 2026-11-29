// app.js : espace de travail et liaisons entre l'interface (reprise d'EasyBloc micro:bit) et les fonctions Galaxia :
// fichiers, panneaux, console, simulation, téléversement. Chargé avant bandeau.js, qui en dépend (window.workspace,
// #run-sim, #btn-reset, window.simuEnCours, #btn-theme, #btn-contraste).
'use strict';

(function () {
  const $ = id => document.getElementById(id);
  const racine = document.documentElement;
  const CLE_PROGRAMME = 'eb_galaxia_programme';
  const stocker = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* stockage indisponible */ } };
  const lire = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };

  // ------------------------------------------------------------------ espace de travail (réglages de la version micro:bit)
  const ws = Blockly.inject('blocklyDiv', {
    toolbox: window.EB_BOITE, renderer: 'thrasos', media: 'lib/blockly/media/',
    theme: Blockly.Theme.defineTheme('demarrageGalaxia', { base: Blockly.Themes.Classic, fontStyle: { family: "Inter, 'Segoe UI', Arial, sans-serif", weight: '500' } }),
    grid: { spacing: 20, length: 3, colour: '#e8e8e8', snap: true },
    zoom: { controls: true, wheel: true, startScale: 1, minScale: 0.3, maxScale: 3, scaleSpeed: 1.2 },
    move: { scrollbars: true, drag: true, wheel: false }, trashcan: true,
  });
  window.workspace = ws;
  ws.addChangeListener(Blockly.Events.disableOrphans);

  const PROGRAMME_DE_DEPART = { blocks: { languageVersion: 0, blocks: [
    { type: 'g_au_demarrage', x: 30, y: 30 },
    { type: 'g_toujours', x: 30, y: 150 },
  ] } };
  function charger(etat) {
    ws.clear();
    try { Blockly.serialization.workspaces.load(etat, ws); }
    catch (e) { log('Programme illisible : ' + e.message + '\n', 'erreur'); Blockly.serialization.workspaces.load(PROGRAMME_DE_DEPART, ws); }
  }

  // ------------------------------------------------------------------ état (sous le bandeau, comme la version micro:bit)
  let minuterieEtat = null;
  function afficherEtat(texte, erreur) {
    const el = $('etat'); if (!el) return;
    el.textContent = texte; el.classList.toggle('erreur', !!erreur);
    clearTimeout(minuterieEtat);
    minuterieEtat = setTimeout(() => { el.textContent = ''; }, erreur ? 6000 : 3000);
  }

  window.EB_etat = afficherEtat;

  // ------------------------------------------------------------------ console
  const sortie = $('console-sortie');
  // Une ligne = un élément .console-ligne horodaté (data-t) avec sa source (data-src : carte, sim ou info), comme la
  // version micro:bit : l'onglet Graphique (graphique.js) lit ces lignes. Le flux de la carte arrive par morceaux :
  // la ligne en cours reste ouverte jusqu'au retour à la ligne.
  const lignesOuvertes = {};
  function log(texte, genre) {
    const src = genre === 'carte' || genre === 'sim' ? genre : 'info';
    const propre = texte.replace(/\x1b\[[0-9;]*[A-Za-z]/g, '').replace(/\r/g, '').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '');
    const enBas = sortie.scrollHeight - sortie.scrollTop - sortie.clientHeight < 30;
    const morceaux = propre.split('\n');
    morceaux.forEach((m, i) => {
      const fermee = i < morceaux.length - 1;
      if (!m && !fermee) return;
      let ligne = lignesOuvertes[src];
      if (!ligne) {
        ligne = document.createElement('div');
        ligne.className = 'console-ligne' + (genre ? ' ' + genre : '');
        ligne.dataset.src = src; ligne.dataset.t = Date.now();
        sortie.appendChild(ligne);
        lignesOuvertes[src] = ligne;
      }
      ligne.textContent += m;
      if (fermee) delete lignesOuvertes[src];
    });
    while (sortie.childNodes.length > 2000) sortie.removeChild(sortie.firstChild);
    if (enBas) sortie.scrollTop = sortie.scrollHeight;
    if (window.EB_graphique) window.EB_graphique.planifier();
    if (genre === 'erreur') afficherEtat(texte.trim(), true);
  }
  window.EB_console = log;
  const barre = document.createElement('div'); barre.id = 'progression'; barre.hidden = true; barre.appendChild(document.createElement('div'));
  document.body.appendChild(barre);
  window.EB_progression = p => { barre.hidden = p === null; barre.firstElementChild.style.width = (p || 0) + '%'; };

  // ------------------------------------------------------------------ panneaux Console, Simulation, Code
  function basculer(bouton, panneau, ouvrir) {
    const replie = ouvrir === undefined ? !panneau.classList.contains('replie') : !ouvrir;
    panneau.classList.toggle('replie', replie);
    bouton.classList.toggle('inactif', replie);
    setTimeout(() => Blockly.svgResize(ws), 0);
  }
  const panneauConsole = $('console-panneau');
  $('btn-vue-console').onclick = () => basculer($('btn-vue-console'), panneauConsole);
  $('btn-console-fermer').onclick = () => basculer($('btn-vue-console'), panneauConsole, false);
  $('btn-vue-simu').onclick = () => basculer($('btn-vue-simu'), $('simulator-container'));
  $('btn-vue-code').onclick = () => { basculer($('btn-vue-code'), $('code-container')); majCode(); };
  const ouvrirConsole = () => basculer($('btn-vue-console'), panneauConsole, true);
  window.addEventListener('resize', () => Blockly.svgResize(ws));

  // ------------------------------------------------------------------ code MicroPython
  let codePython = '';
  function majCode() {
    try { codePython = window.genererPython(ws); }
    catch (e) { codePython = '# Erreur de génération : ' + e.message; console.error(e); }
    $('code-display').textContent = codePython;
  }
  $('btn-copier-code').onclick = async () => {
    try { await navigator.clipboard.writeText(codePython); afficherEtat('Code copié.'); }
    catch (e) { afficherEtat('Copie impossible : ' + e.message, true); }
  };

  // ------------------------------------------------------------------ montage : places des modules, carte d'extension
  // montage.js (module chargé après ce fichier) expose montageCommentaire (« # montage : {...} ») et montageRestaurer.
  function etatMontage() {
    const ligne = window.montageCommentaire ? window.montageCommentaire() : '';
    try { return ligne ? JSON.parse(ligne.slice(ligne.indexOf('{'))) : null; } catch (e) { return null; }
  }
  // Vue Réseau (reseau-vue.js, chargé après ce fichier) : plan du réseau enregistré avec le programme.
  const etatReseau = () => (window.EB_reseauVue ? window.EB_reseauVue.etat() : null);
  function restaurerReseau(donnees) {
    const essayer = n => { if (window.EB_reseauVue) window.EB_reseauVue.restaurer(donnees || null); else if (n > 0) setTimeout(() => essayer(n - 1), 100); };
    essayer(50);
  }
  function restaurerMontage(donnees) {
    const essayer = n => { if (window.montageRestaurer) window.montageRestaurer(donnees || null); else if (n > 0) setTimeout(() => essayer(n - 1), 100); };
    essayer(50);
  }

  // ------------------------------------------------------------------ fichiers
  const champNom = $('nom-fichier');
  function nomFichier(ext) {
    const base = (champNom && champNom.value || '').replace(/[\\/:*?"<>|\u0000-\u001f]/g, '').trim();
    return (base || 'programme_galaxia') + ext;
  }
  function telecharger(nom, contenu, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(contenu instanceof Blob ? contenu : new Blob([contenu], { type }));
    a.download = nom; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  $('nouveau-projet-btn').onclick = () => {
    if (ws.getAllBlocks(false).length > 2 && !confirm('Effacer le programme en cours ?')) return;
    charger(PROGRAMME_DE_DEPART);
    restaurerMontage(null);
    restaurerReseau(null);
    if (champNom) champNom.value = '';
  };
  $('download-json-btn').onclick = () => telecharger(nomFichier('.json'),
    JSON.stringify({ application: 'EasyBloc Galaxia', version: 1, nom: champNom ? champNom.value : '', montage: etatMontage(), reseau: etatReseau(), ...Blockly.serialization.workspaces.save(ws) }, null, 1),
    'application/json');
  $('download-py-btn').onclick = () => { majCode(); telecharger(nomFichier('.py'), codePython, 'text/x-python'); afficherEtat('Script .py téléchargé.'); };
  $('import-json-btn').onclick = () => $('import-json-input').click();
  $('import-json-input').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try {
      const donnees = JSON.parse(await f.text());
      charger(donnees);
      restaurerMontage(donnees.montage);
      restaurerReseau(donnees.reseau);
      if (champNom) champNom.value = donnees.nom || f.name.replace(/\.(json|easybloc)$/i, '');
      afficherEtat(`Programme « ${f.name} » ouvert.`);
    } catch (err) { afficherEtat('Fichier illisible : ' + err.message, true); }
    e.target.value = '';
  };

  // Menus déroulants (même comportement que la version micro:bit, un.js) : un clic ouvre, un clic ailleurs ou sur une entrée ferme.
  document.querySelectorAll('.menu-deroulant').forEach(menu => {
    const bouton = menu.querySelector('.menu-btn'), panneau = menu.querySelector('.menu-panneau');
    if (!bouton || !panneau) return;
    bouton.addEventListener('click', e => {
      e.stopPropagation();
      const ouvrir = !panneau.classList.contains('visible');
      document.querySelectorAll('.menu-panneau.visible').forEach(p => p.classList.remove('visible'));
      if (ouvrir) panneau.classList.add('visible');
    });
    panneau.querySelectorAll('button').forEach(b => b.addEventListener('click', () => panneau.classList.remove('visible')));
  });
  document.addEventListener('click', e => {
    document.querySelectorAll('.menu-panneau.visible').forEach(p => {
      const menu = p.closest('.menu-deroulant');
      if (!menu || !menu.contains(e.target)) p.classList.remove('visible');
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') document.querySelectorAll('.menu-panneau.visible').forEach(p => p.classList.remove('visible'));
  });

  // Défaire / Refaire
  $('btn-annuler').onclick = () => ws.undo(false);
  $('btn-refaire').onclick = () => ws.undo(true);

  // Capture des blocs en PNG
  $('capture-ecran-btn').onclick = () => {
    const toile = ws.getCanvas(), boite = toile.getBBox();
    if (!boite.width) { afficherEtat('Aucun bloc à capturer.', true); return; }
    const marge = 20, l = Math.ceil(boite.width + 2 * marge), h = Math.ceil(boite.height + 2 * marge);
    const css = [...document.querySelectorAll('style')].map(s => s.textContent).filter(t => t.includes('.blockly')).join('\n');
    const copie = toile.cloneNode(true);
    copie.setAttribute('transform', `translate(${marge - boite.x},${marge - boite.y})`);
    const fond = ws.getTheme().getComponentStyle('workspaceBackgroundColour') || '#ffffff';
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${l}" height="${h}" class="${ws.getInjectionDiv().className}">` +
      `<style>${css}</style><rect width="100%" height="100%" fill="${fond}"/>${new XMLSerializer().serializeToString(copie)}</svg>`;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = l * 2; c.height = h * 2;
      const ctx = c.getContext('2d'); ctx.scale(2, 2); ctx.drawImage(img, 0, 0);
      c.toBlob(b => { telecharger(nomFichier('.png'), b); afficherEtat('Capture des blocs téléchargée.'); });
    };
    img.onerror = () => afficherEtat('Capture impossible dans ce navigateur.', true);
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };

  // ------------------------------------------------------------------ thème et contraste (moteurs #btn-theme / #btn-contraste)
  $('btn-theme').onclick = () => {
    const clair = racine.dataset.theme !== 'light';
    if (clair) racine.dataset.theme = 'light'; else delete racine.dataset.theme;
    stocker('themeApp', clair ? 'light' : 'dark');
    window.appliquerThemeBlockly && window.appliquerThemeBlockly();
  };
  $('btn-contraste').onclick = () => {
    const eleve = racine.dataset.contrast !== 'high';
    if (eleve) racine.dataset.contrast = 'high'; else delete racine.dataset.contrast;
    stocker('contrasteApp', eleve ? 'high' : 'normal');
    window.appliquerThemeBlockly && window.appliquerThemeBlockly();
  };

  // ------------------------------------------------------------------ simulation (#run-sim et #btn-reset : moteurs du bouton vert)
  for (const id of ['run-sim', 'btn-reset']) {
    const b = document.createElement('button'); b.id = id; b.hidden = true; document.body.appendChild(b);
  }
  function lancerSimulation() {
    let code;
    try { code = window.genererSimulation(ws); } catch (e) { log('Erreur : ' + e.message + '\n', 'erreur'); return; }
    window.EB_simulateur.lancer(code);
  }
  $('run-sim').onclick = lancerSimulation;
  $('btn-reset').onclick = () => window.EB_simulateur.arreter();
  $('sim-reinit').onclick = async () => { await window.EB_simulateur.arreter(); lancerSimulation(); };
  $('btn-shake').onclick = () => window.EB_simulateur.geste('shake');
  setInterval(() => { window.simuEnCours = window.EB_simulateur.enCours(); }, 200);
  window.EB_simulateur.initialiser();

  // ------------------------------------------------------------------ carte : connexion, téléversement, console
  const serie = window.EB_serie;
  async function connecter() {
    if (serie.connectee()) { await serie.deconnecter(); return; }
    ouvrirConsole();
    await serie.connecter();
  }
  $('port-refresh').onclick = connecter;
  $('btn-console-carte').onclick = connecter;
  $('btn-console-interrompre').onclick = () => serie.interrompre();
  $('btn-envoyer').onclick = async () => {
    majCode();
    if (codePython.startsWith('# Erreur')) { afficherEtat('Corrigez le programme avant de le téléverser.', true); return; }
    ouvrirConsole();
    if (await serie.televerser(codePython)) afficherEtat('Programme envoyé sur la carte.');
  };
  new MutationObserver(() => {
    const connectee = document.body.classList.contains('carte-connectee');
    const b = $('btn-console-carte');
    b.classList.toggle('connecte', connectee);
    b.textContent = connectee ? 'Déconnecter' : 'Connecter';
    $('console-entree').disabled = $('console-envoyer').disabled = !connectee;
    $('btn-console-interrompre').disabled = !connectee;
  }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
  $('btn-console-interrompre').disabled = true;
  $('btn-console-effacer').onclick = () => { sortie.textContent = ''; for (const k in lignesOuvertes) delete lignesOuvertes[k]; };
  $('console-saisie').onsubmit = async e => {
    e.preventDefault();
    const champ = $('console-entree');
    await serie.envoyerLigne(champ.value);
    champ.value = '';
  };
  if (!serie.disponible()) {
    $('btn-envoyer').title = $('port-refresh').title = 'Web Serial indisponible : utilisez Chrome ou Edge sur ordinateur';
  }

  // Aide
  $('aide-demarrer-btn').onclick = () => {
    ouvrirConsole();
    log('Bien démarrer : glissez des blocs dans « au démarrage » ou « répéter indéfiniment », puis « Lancer la simulation ». ' +
      'Pour la vraie carte : branchez-la en USB, « Connecter », puis « Téléverser » (Chrome ou Edge).\n', 'info');
  };

  // ------------------------------------------------------------------ chargement et sauvegarde automatique
  let sauve = null;
  try { sauve = JSON.parse(lire(CLE_PROGRAMME)); } catch (e) { sauve = null; }
  charger(sauve && sauve.blocks ? sauve : PROGRAMME_DE_DEPART);
  if (champNom && sauve && sauve.nom) champNom.value = sauve.nom;
  if (sauve && sauve.montage) restaurerMontage(sauve.montage);
  if (sauve && sauve.reseau) restaurerReseau(sauve.reseau);
  window.appliquerThemeBlockly && window.appliquerThemeBlockly();
  let minuterie = null;
  ws.addChangeListener(e => {
    if (e.isUiEvent) return;
    clearTimeout(minuterie);
    minuterie = setTimeout(() => {
      if (!$('code-container').classList.contains('replie')) majCode();
      sauverTout();
    }, 150);
  });
  // Déplacer un module du montage ne modifie pas les blocs : on compare l'état du montage au dernier enregistré.
  let montageEnregistre = JSON.stringify((sauve && sauve.montage) || null);
  function sauverTout() {
    const montage = etatMontage();
    montageEnregistre = JSON.stringify(montage);
    stocker(CLE_PROGRAMME, JSON.stringify({ nom: champNom ? champNom.value : '', montage, reseau: etatReseau(), ...Blockly.serialization.workspaces.save(ws) }));
  }
  window.EB_sauverTout = sauverTout;   // vue Réseau (reseau-vue.js) : enregistre le plan modifié
  setInterval(() => { if (window.montageCommentaire && JSON.stringify(etatMontage()) !== montageEnregistre) sauverTout(); }, 1000);
  majCode();
})();
