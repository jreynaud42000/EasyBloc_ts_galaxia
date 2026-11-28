// app.js : mise en place de l'espace de travail, thèmes, fichiers, console et boutons.
'use strict';

(function () {
  const $ = s => document.querySelector(s);
  const CLE_PROGRAMME = 'eb_galaxia_programme', CLE_THEME = 'eb_galaxia_theme';
  const stocker = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* stockage indisponible */ } };
  const lire = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };

  // ------------------------------------------------------------------ thèmes Blockly
  const POLICE = { family: "Inter, 'Segoe UI', Arial, sans-serif", weight: '500', size: 11 };
  const themes = {
    dark: Blockly.Theme.defineTheme('galaxiaSombre', {
      base: Blockly.Themes.Classic, fontStyle: POLICE,
      componentStyles: {
        workspaceBackgroundColour: '#1e1f23', toolboxBackgroundColour: '#141517', toolboxForegroundColour: '#e9e9ea',
        flyoutBackgroundColour: '#2a2c31', flyoutForegroundColour: '#ddd', flyoutOpacity: 1,
        scrollbarColour: '#555', insertionMarkerColour: '#fff', insertionMarkerOpacity: 0.3,
      },
    }),
    light: Blockly.Theme.defineTheme('galaxiaClair', {
      base: Blockly.Themes.Classic, fontStyle: POLICE,
      componentStyles: {
        workspaceBackgroundColour: '#ffffff', toolboxBackgroundColour: '#2e2e2e', toolboxForegroundColour: '#ffffff',
        flyoutBackgroundColour: '#d9d9d9', flyoutForegroundColour: '#222', flyoutOpacity: 1, scrollbarColour: '#999',
      },
    }),
  };
  const themeCourant = () => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';

  // ------------------------------------------------------------------ espace de travail
  const ws = Blockly.inject('blocklyDiv', {
    toolbox: window.EB_BOITE, theme: themes[themeCourant()], media: 'lib/blockly/media/', renderer: 'thrasos',
    grid: { spacing: 20, length: 3, colour: themeCourant() === 'light' ? '#e8e8e8' : '#34373d', snap: true },
    zoom: { controls: true, wheel: true, startScale: 0.9, minScale: 0.3, maxScale: 3, scaleSpeed: 1.2 },
    trashcan: true, move: { scrollbars: true, drag: true, wheel: false },
  });
  window.workspace = ws;
  ws.addChangeListener(Blockly.Events.disableOrphans);

  const PROGRAMME_DE_DEPART = {
    blocks: { languageVersion: 0, blocks: [
      { type: 'g_au_demarrage', x: 30, y: 30, inputs: { DO: { block: {
        type: 'g_afficher', inputs: { VALUE: { shadow: { type: 'text', fields: { TEXT: 'Bonjour !' } } } } } } } },
      { type: 'g_toujours', x: 30, y: 170 },
    ] },
  };

  function charger(etat) {
    ws.clear();
    try { Blockly.serialization.workspaces.load(etat, ws); }
    catch (e) { console.error(e); log('Programme illisible : ' + e.message + '\n', 'erreur'); Blockly.serialization.workspaces.load(PROGRAMME_DE_DEPART, ws); }
  }
  let sauve = null;
  try { sauve = JSON.parse(lire(CLE_PROGRAMME)); } catch (e) { sauve = null; }
  charger(sauve && sauve.blocks ? sauve : PROGRAMME_DE_DEPART);

  // ------------------------------------------------------------------ code affiché
  let codePython = '';
  function majCode() {
    try { codePython = window.genererPython(ws); }
    catch (e) { codePython = '# Erreur de génération : ' + e.message; console.error(e); }
    $('#code-python').textContent = codePython;
  }
  let minuterie = null;
  ws.addChangeListener(e => {
    if (e.isUiEvent) return;
    clearTimeout(minuterie);
    minuterie = setTimeout(() => {
      majCode();
      stocker(CLE_PROGRAMME, JSON.stringify(Blockly.serialization.workspaces.save(ws)));
    }, 150);
  });
  majCode();

  // ------------------------------------------------------------------ console
  const zone = $('#console-texte');
  function log(texte, genre) {
    const s = document.createElement('span');
    if (genre) s.className = genre;
    // On retire les codes de contrôle (REPL brut, effacement d'écran) sauf retours à la ligne.
    s.textContent = texte.replace(/\x1b\[[0-9;]*[A-Za-z]/g, '').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g, '');
    const enBas = zone.scrollHeight - zone.scrollTop - zone.clientHeight < 30;
    zone.appendChild(s);
    while (zone.childNodes.length > 2000) zone.removeChild(zone.firstChild);
    if (enBas) zone.scrollTop = zone.scrollHeight;
  }
  window.EB_console = log;
  window.EB_progression = p => {
    const barre = $('#progression');
    barre.hidden = p === null;
    barre.firstElementChild.style.width = (p || 0) + '%';
  };
  $('#btn-effacer-console').onclick = () => { zone.textContent = ''; };
  $('#console-saisie').addEventListener('keydown', async e => {
    if (e.key !== 'Enter') return;
    if (!window.EB_serie.connectee()) { log('Connectez d\'abord la carte.\n', 'erreur'); return; }
    await window.EB_serie.envoyerLigne(e.target.value);
    e.target.value = '';
  });

  // ------------------------------------------------------------------ fichiers
  function telecharger(nom, contenu, type) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([contenu], { type }));
    a.download = nom; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  $('#btn-nouveau').onclick = () => {
    if (ws.getAllBlocks(false).length > 2 && !confirm('Effacer le programme en cours ?')) return;
    charger(PROGRAMME_DE_DEPART);
  };
  $('#btn-enregistrer').onclick = () => telecharger('programme_galaxia.json',
    JSON.stringify({ application: 'EasyBloc Galaxia', version: 1, ...Blockly.serialization.workspaces.save(ws) }, null, 1), 'application/json');
  $('#btn-exporter').onclick = () => telecharger('code.py', codePython, 'text/x-python');
  $('#btn-ouvrir').onclick = () => $('#fichier').click();
  $('#fichier').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    try { charger(JSON.parse(await f.text())); log(`Programme « ${f.name} » ouvert.\n`, 'info'); }
    catch (err) { log('Fichier illisible : ' + err.message + '\n', 'erreur'); }
    e.target.value = '';
  };
  $('#btn-copier').onclick = async () => {
    try { await navigator.clipboard.writeText(codePython); log('Code copié.\n', 'info'); }
    catch (e) { log('Copie impossible : ' + e.message + '\n', 'erreur'); }
  };

  // ------------------------------------------------------------------ simulation et carte
  window.EB_simulateur.initialiser();
  $('#btn-simuler').onclick = () => {
    let code;
    try { code = window.genererSimulation(ws); } catch (e) { log('Erreur : ' + e.message + '\n', 'erreur'); return; }
    window.EB_simulateur.lancer(code);
  };
  $('#btn-arreter-sim').onclick = () => window.EB_simulateur.arreter();
  $('#btn-connecter').onclick = () => window.EB_serie.connecter();
  $('#btn-stop-carte').onclick = () => window.EB_serie.interrompre();
  $('#btn-televerser').onclick = async () => {
    majCode();
    if (codePython.startsWith('# Erreur')) { log('Corrigez le programme avant de le téléverser.\n', 'erreur'); return; }
    await window.EB_serie.televerser(codePython);
  };
  if (!window.EB_serie.disponible()) {
    $('#btn-connecter').title = $('#btn-televerser').title = 'Web Serial indisponible : utilisez Chrome ou Edge sur ordinateur';
  }

  // ------------------------------------------------------------------ thème
  $('#btn-theme').onclick = () => {
    const t = themeCourant() === 'light' ? 'dark' : 'light';
    if (t === 'light') document.documentElement.dataset.theme = 'light';
    else delete document.documentElement.dataset.theme;
    stocker(CLE_THEME, t === 'light' ? 'light' : '');
    ws.setTheme(themes[t]);
    const grille = document.querySelector('.blocklyMainBackground')?.ownerSVGElement?.querySelectorAll('pattern line');
    grille && grille.forEach(l => l.setAttribute('stroke', t === 'light' ? '#e8e8e8' : '#34373d'));
  };

  window.addEventListener('resize', () => Blockly.svgResize(ws));
  log('EasyBloc Galaxia prêt. « Simuler » exécute le programme dans la page ; « Téléverser » l\'envoie sur la carte (Chrome ou Edge).\n', 'info');
})();
