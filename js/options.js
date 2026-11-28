// options.js (Galaxia) : panneau administrateur, sur le modèle d'EasyBloc micro:bit (même raccourci, mêmes styles :
// #btn-options, #voile-options, .panneau-admin-liste). Onglets repris : Catégories (glisser pour réordonner, œil pour
// masquer, crayon pour renommer, pastille pour recolorer) et Aide (readme.txt). Non repris : Sous-menus, Libellés.
// Ctrl+Alt+Maj+A affiche ou masque le bouton « Options » : simple dissuasion contre un clic d'élève, pas une protection.
// Chargé avant app.js : la boîte à outils de départ tient déjà compte des réglages.
'use strict';

(function () {
  const CLE = 'eb_galaxia_config_admin';
  const ORIGINAL = JSON.parse(JSON.stringify(window.EB_BOITE));
  const parDefaut = () => ({ ordre: [], masquees: [], noms: {}, couleurs: {} });
  let config = parDefaut();
  try { config = Object.assign(parDefaut(), JSON.parse(localStorage.getItem(CLE) || '{}')); } catch (e) { config = parDefaut(); }
  const sauver = () => { try { localStorage.setItem(CLE, JSON.stringify(config)); } catch (e) { /* stockage refusé */ } };

  const categoriesOrigine = () => ORIGINAL.contents.filter(c => c.kind === 'category');

  /** Boîte à outils reconstruite depuis l'original (jamais modifié) : ordre, masquage, noms, couleurs. */
  function construireBoite() {
    const origine = JSON.parse(JSON.stringify(ORIGINAL.contents));
    const cats = origine.filter(c => c.kind === 'category');
    const rang = nom => { const i = config.ordre.indexOf(nom); return i < 0 ? 1000 + cats.findIndex(c => c.name === nom) : i; };
    const ordonnees = cats.slice().sort((a, b) => rang(a.name) - rang(b.name));
    let k = 0;   // les séparateurs restent à leur place ; les catégories prennent le nouvel ordre
    const contenus = origine.map(e => e.kind === 'category' ? ordonnees[k++] : e).filter(e => !(e.kind === 'category' && config.masquees.includes(e.name)));
    for (const c of contenus) {
      if (c.kind !== 'category') continue;
      const nom = c.name;
      if (config.couleurs[nom]) c.colour = config.couleurs[nom];
      if (config.noms[nom]) c.name = config.noms[nom];
    }
    return { kind: 'categoryToolbox', contents: contenus };
  }
  window.EB_BOITE = construireBoite();

  function appliquer() {
    sauver();
    if (window.workspace) { window.workspace.updateToolbox(construireBoite()); window.workspace.getToolbox().refreshSelection(); }
  }

  // ------------------------------------------------------------------ panneau
  let voile = null, liste = null;
  function ligneCategorie(c) {
    const nom = c.name, li = document.createElement('li');
    li.draggable = true; li.dataset.nom = nom;
    li.classList.toggle('masquee', config.masquees.includes(nom));
    const couleur = document.createElement('input');
    couleur.type = 'color'; couleur.className = 'pastille-couleur'; couleur.value = config.couleurs[nom] || c.colour;
    couleur.title = 'Couleur de la catégorie';
    couleur.oninput = () => { config.couleurs[nom] = couleur.value; appliquer(); };
    const libelle = document.createElement('span'); libelle.className = 'nom-ligne'; libelle.textContent = config.noms[nom] || nom;
    const crayon = document.createElement('button'); crayon.className = 'icone-admin'; crayon.textContent = '✎'; crayon.title = 'Renommer';
    crayon.onclick = () => {
      const champ = document.createElement('input'); champ.type = 'text'; champ.value = libelle.textContent;
      li.replaceChild(champ, libelle); champ.focus(); champ.select();
      const valider = annuler => {
        if (!champ.isConnected) return;
        const v = champ.value.trim();
        if (!annuler) { if (v && v !== nom) config.noms[nom] = v; else delete config.noms[nom]; appliquer(); }
        libelle.textContent = config.noms[nom] || nom;
        li.replaceChild(libelle, champ);
      };
      champ.onblur = () => valider(false);
      champ.onkeydown = e => { if (e.key === 'Enter') valider(false); if (e.key === 'Escape') valider(true); };
    };
    const oeil = document.createElement('button'); oeil.className = 'icone-admin';
    const majOeil = () => { const m = config.masquees.includes(nom); oeil.textContent = m ? '◌' : '👁'; oeil.title = m ? 'Afficher aux élèves' : 'Masquer aux élèves'; };
    oeil.onclick = () => {
      config.masquees = config.masquees.includes(nom) ? config.masquees.filter(n => n !== nom) : config.masquees.concat(nom);
      li.classList.toggle('masquee', config.masquees.includes(nom)); majOeil(); appliquer();
    };
    majOeil();
    li.append(couleur, libelle, crayon, oeil);
    li.addEventListener('dragstart', e => { li.classList.add('attrape'); e.dataTransfer.setData('text/plain', nom); });
    li.addEventListener('dragend', () => li.classList.remove('attrape'));
    li.addEventListener('dragover', e => { e.preventDefault(); li.classList.add('survol'); });
    li.addEventListener('dragleave', () => li.classList.remove('survol'));
    li.addEventListener('drop', e => {
      e.preventDefault(); li.classList.remove('survol');
      const deplace = liste.querySelector(`li[data-nom="${CSS.escape(e.dataTransfer.getData('text/plain'))}"]`);
      if (!deplace || deplace === li) return;
      liste.insertBefore(deplace, li);
      config.ordre = [...liste.children].map(l => l.dataset.nom); appliquer();
    });
    return li;
  }
  function remplirListe() {
    liste.innerHTML = '';
    const cats = categoriesOrigine();
    const rang = nom => { const i = config.ordre.indexOf(nom); return i < 0 ? 1000 + cats.findIndex(c => c.name === nom) : i; };
    cats.slice().sort((a, b) => rang(a.name) - rang(b.name)).forEach(c => liste.appendChild(ligneCategorie(c)));
  }
  function construire() {
    if (voile) return;
    voile = document.createElement('div'); voile.id = 'voile-options';
    voile.innerHTML = '<div id="panneau-options" role="dialog" aria-modal="true" aria-label="Panneau administrateur">' +
      '<h3>Panneau administrateur</h3>' +
      '<div class="onglets-admin"><button class="onglet-admin actif" data-onglet="categories">Catégories</button>' +
      '<button class="onglet-admin" data-onglet="aide">Aide</button></div>' +
      '<div class="vue-admin active" data-vue="categories"><p>Glissez pour réordonner. L’œil masque une catégorie aux élèves, ' +
      'le crayon renomme son intitulé, la pastille change sa couleur. Conservé d’une session à l’autre.</p>' +
      '<ul id="liste-categories" class="panneau-admin-liste"></ul>' +
      '<div class="actions"><button id="btn-ordre-fermer">Fermer</button><button id="btn-ordre-defaut">Tout réinitialiser</button></div></div>' +
      '<div class="vue-admin" data-vue="aide"><p>Contenu de <code>readme.txt</code>, le mode d’emploi du projet.</p>' +
      '<a href="readme.txt" target="_blank" rel="noopener">Ouvrir dans un nouvel onglet ↗</a><pre id="zone-aide">Chargement…</pre></div></div>';
    document.body.appendChild(voile);
    liste = voile.querySelector('#liste-categories');
    voile.addEventListener('click', e => { if (e.target === voile) fermer(); });
    voile.addEventListener('keydown', e => { if (e.key === 'Escape') fermer(); });
    voile.querySelector('#btn-ordre-fermer').onclick = fermer;
    voile.querySelector('#btn-ordre-defaut').onclick = () => {
      if (!confirm('Revenir à l’ordre, aux noms et aux couleurs d’origine, et réafficher toutes les catégories ?')) return;
      config = parDefaut(); appliquer(); remplirListe();
    };
    voile.querySelectorAll('.onglet-admin').forEach(o => o.onclick = () => {
      voile.querySelectorAll('.onglet-admin').forEach(x => x.classList.toggle('actif', x === o));
      voile.querySelectorAll('.vue-admin').forEach(v => v.classList.toggle('active', v.dataset.vue === o.dataset.onglet));
      if (o.dataset.onglet === 'aide') {
        const zone = voile.querySelector('#zone-aide');
        if (zone.dataset.charge) return;
        fetch('readme.txt', { cache: 'no-store' }).then(r => r.text()).then(t => { zone.textContent = t; zone.dataset.charge = '1'; })
          .catch(() => { zone.textContent = 'readme.txt introuvable.'; });
      }
    });
  }
  function ouvrir() { construire(); remplirListe(); voile.classList.add('ouvert'); voile.querySelector('#btn-ordre-fermer').focus(); }
  function fermer() { if (voile) voile.classList.remove('ouvert'); }

  document.addEventListener('DOMContentLoaded', () => {
    const bouton = document.getElementById('btn-options');
    if (bouton) bouton.onclick = ouvrir;
  });
  document.addEventListener('keydown', e => {
    if (e.ctrlKey && e.altKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
      const bouton = document.getElementById('btn-options');
      if (bouton) bouton.style.display = bouton.style.display === 'inline-block' ? '' : 'inline-block';
      e.preventDefault();
    }
  });
  window.adminTest = { ouvrir, fermer, config: () => config, construireBoite };
})();
