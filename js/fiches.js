// fiches.js : clic droit sur un bloc > « Expliquer ce bloc ». La fiche aide/<type>.html (fabriquée par
// outils/fiches) s'affiche DANS EasyBloc, dans une fenêtre intégrée (jamais une page web), comme la version micro:bit
// (un.js, ouvrirFicheBloc) : boutons « Remplacer mon programme » / « Ajouter à mon programme », fiche ajustée à la
// fenêtre. Un bloc sans fiche montre sa bulle d'aide.
'use strict';

(function () {
  const $ = id => document.getElementById(id);
  const voile = $('voile-fiche');
  if (!voile) return;
  const etat = (t, e) => window.EB_etat && window.EB_etat(t, e);
  const programmeDeDepart = () => {
    const tous = window.workspace.getAllBlocks(false);
    return tous.length <= 2 && tous.every(b => b.type === 'g_au_demarrage' || b.type === 'g_toujours');
  };

  function fermer() { voile.classList.remove('ouvert'); $('fiche-corps').textContent = ''; }

  /** Programme d'exemple ajouté sous les blocs existants (une seule annulation). */
  function inserer(blocs) {
    const ws = window.workspace;
    const bas = ws.getTopBlocks(false).reduce((y, b) => Math.max(y, b.getBoundingRectangle().bottom), 0);
    Blockly.Events.setGroup(true);
    try {
      JSON.parse(JSON.stringify(blocs)).forEach((def, i) => {
        const b = Blockly.serialization.blocks.append(def, ws, { recordUndo: true });
        b.moveBy(20, bas + 40 + i * 20);
      });
    } finally { Blockly.Events.setGroup(false); }
  }
  window.essayerExemple = function (blocs) {
    if (!programmeDeDepart() && !confirm('Remplacer votre programme par le programme d\'exemple ?')) return false;
    fermer();
    const ws = window.workspace;
    Blockly.Events.setGroup(true);
    try {
      ws.clear();
      JSON.parse(JSON.stringify(blocs)).forEach(def => Blockly.serialization.blocks.append(def, ws, { recordUndo: true }));
      ws.cleanUp();
    } finally { Blockly.Events.setGroup(false); }
    etat('Programme d\'exemple chargé.');
    return true;
  };
  window.ajouterExempleFiche = function (blocs) { fermer(); inserer(blocs); etat('Exemple ajouté à votre programme.'); };

  function adapterBoutons(doc) {
    if (programmeDeDepart() || !doc) return;
    const style = doc.createElement('style');
    style.textContent = '.aide-essayer.aide-remplacer { background: #fff; color: #222; border: 1px solid #bbb; }' +
      '.aide-essayer.aide-remplacer:hover { background: #ececec; } .aide-essayer.aide-ajouter { margin-left: 8px; }' +
      '.aide-essayer:focus-visible { outline: 3px solid #4caa3c; outline-offset: 2px; }';
    doc.head.appendChild(style);
    doc.querySelectorAll('.aide-essayer').forEach(bouton => {
      const m = /essayerExemple\('([^']*)'\)/.exec(bouton.getAttribute('onclick') || '');
      const id = m ? m[1] : 'programme-exemple';
      bouton.textContent = 'Remplacer mon programme';
      bouton.title = 'Effacer votre programme et mettre l\'exemple à la place (Ctrl+Z pour annuler)';
      bouton.classList.add('aide-remplacer');
      const ajout = doc.createElement('button');
      ajout.type = 'button'; ajout.className = 'aide-essayer aide-ajouter';
      ajout.textContent = 'Ajouter à mon programme';
      ajout.title = 'Ajouter ce programme d\'exemple à votre programme';
      ajout.addEventListener('click', () => { const s = doc.getElementById(id); if (s) window.ajouterExempleFiche(JSON.parse(s.textContent)); });
      bouton.after(ajout);
    });
  }
  // Fiche sans ascenseur quand c'est possible : le dessin de l'exemple est réduit (jamais sous 60 %).
  function ajuster(cadre) {
    const doc = cadre.contentDocument;
    if (!doc || !doc.body) return;
    const dessins = Array.from(doc.querySelectorAll('svg.aide-blocs'));
    if (!dessins.length || doc.querySelector('details[open]')) return;
    dessins.forEach(svg => { svg.style.width = ''; });
    const depasse = doc.documentElement.scrollHeight - cadre.clientHeight;
    if (depasse <= 0) return;
    const hauteur = dessins.reduce((t, svg) => t + svg.getBoundingClientRect().height, 0);
    const naturelle = dessins.reduce((t, svg) => t + (Number(svg.getAttribute('height')) || svg.getBoundingClientRect().height), 0);
    if (!hauteur) return;
    const rapport = Math.min(1, Math.max(naturelle * 0.6, hauteur - depasse - 2) / hauteur);
    dessins.forEach(svg => { svg.style.width = (svg.getBoundingClientRect().width * rapport) + 'px'; });
  }

  /** Bloc sans fiche : sa bulle d'aide, dans la même fenêtre. */
  function aideSimple(bloc) {
    let aide = bloc.getTooltip ? bloc.getTooltip() : '';
    if (typeof aide === 'function') aide = aide();
    const corps = $('fiche-corps');
    corps.textContent = '';
    const p = document.createElement('div');
    p.className = 'fiche-simple';
    p.innerHTML = '<p></p><p class="fiche-simple-note">Ce bloc n\'a pas encore de fiche détaillée.</p>';
    p.firstChild.textContent = aide || 'Pas d\'explication disponible pour ce bloc.';
    corps.appendChild(p);
  }

  async function ouvrir(bloc) {
    let nom = '';
    try { nom = bloc.toString(60, '…'); } catch (e) { nom = bloc.type; }
    $('fiche-titre').textContent = 'Expliquer ce bloc : ' + nom;
    const chemin = 'aide/' + encodeURIComponent(bloc.type) + '.html';
    let existe = false;
    try { const r = await fetch(chemin, { cache: 'no-store' }); existe = r.ok && (r.headers.get('content-type') || '').includes('html'); }
    catch (e) { existe = false; }
    if (!existe) { aideSimple(bloc); voile.classList.add('ouvert'); $('fiche-fermer').focus(); return; }
    afficherPage(chemin, 'Fiche d\'aide du bloc', 'Expliquer ce bloc : ');
  }

  // Page d'aide dans la fenêtre des fiches (fiche d'un bloc, ou tutoriel du menu Aide : préfixe du titre au choix).
  function afficherPage(chemin, titreCadre, prefixe) {
    const cadre = document.createElement('iframe');
    cadre.title = titreCadre;
    cadre.addEventListener('load', () => {
      try { const h1 = cadre.contentDocument.querySelector('h1'); if (h1) $('fiche-titre').textContent = prefixe + h1.textContent.trim(); } catch (e) { /* titre laissé */ }
      try { adapterBoutons(cadre.contentDocument); } catch (e) { /* boutons laissés */ }
      try {
        ajuster(cadre);
        const polices = cadre.contentDocument.fonts;
        if (polices && polices.ready) polices.ready.then(() => ajuster(cadre));
        if ('ResizeObserver' in window) new ResizeObserver(() => ajuster(cadre)).observe(cadre);
      } catch (e) { /* fiche laissée telle quelle */ }
    });
    cadre.src = chemin;
    const corps = $('fiche-corps');
    corps.textContent = '';
    corps.appendChild(cadre);
    voile.classList.add('ouvert');
    $('fiche-fermer').focus();
  }

  $('fiche-fermer').addEventListener('click', fermer);
  voile.addEventListener('click', e => { if (e.target === voile) fermer(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && voile.classList.contains('ouvert')) fermer(); });

  Blockly.ContextMenuRegistry.registry.register({
    id: 'expliquer_ce_bloc',
    scopeType: Blockly.ContextMenuRegistry.ScopeType.BLOCK,
    displayText: () => 'Expliquer ce bloc',
    preconditionFn: () => 'enabled',
    callback: scope => ouvrir(scope.block),
    weight: 1,
  });
  window.ouvrirPageAide = (chemin, titre) => { $('fiche-titre').textContent = titre; afficherPage(chemin, titre, ''); };
  const tutoFirmware = $('tuto-firmware-btn');
  if (tutoFirmware) tutoFirmware.addEventListener('click', () => window.ouvrirPageAide('aide/tuto-firmware.html', 'Tutoriel : flasher MicroPython'));
  const aideReseau = $('aide-reseau-btn');
  if (aideReseau) aideReseau.addEventListener('click', () => window.ouvrirPageAide('aide/vue-reseau.html', 'Aide : simulation de réseau'));
  window.ficheTest = { ouvrir, fermer };
})();
