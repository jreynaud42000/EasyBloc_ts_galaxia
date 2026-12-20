// tuto.js (Galaxia) : visites guidées et message d'accueil. Le moteur (bulle, mise en évidence, étapes qui attendent
// une action réelle, menu du clic droit simulé, accueil) et ses aides sont repris tels quels de tuto.js micro:bit
// (commit 5a2868d) ; les trois visites (générale, console, transfert sur la carte) sont réécrites pour la Galaxia.
// Pour ajouter ou modifier une etape : une entree dans ETAPES_GENERAL, ETAPES_IA, ETAPES_CONSOLE ou ETAPES_CLIC_DROIT.
//   titre, texte  : contenu de la bulle (texte simple, traduit par langue.js : cle = texte francais exact)
//   cible         : selecteur CSS, ou fonction renvoyant un element ou une zone (absent = bulle centree)
//   avant()       : prepare l'ecran (ouvrir un panneau...) quand l'etape s'affiche
//   decor         : { menu: 'bloc' | 'fond', surligne: /texte a mettre en evidence/ } — menu du clic droit simule,
//                   retire des que le vrai menu s'ouvre
//   attendre()    : renvoie true quand l'action demandee est faite (« Bien joué »)
//   attendreClic  : selecteur d'un element dont le clic valide l'etape
//   consigne      : phrase d'action affichee en gras sous le texte
// Pas d'emoji dans les textes (regle du logiciel) : seuls les signes ▸ ▾ ◀ ▶ ✕ ✓ sont permis.
'use strict';
(function () {
const $ = (sel, racine = document) => racine.querySelector(sel);

const bouton = id => document.getElementById(id);
// Texte affiche dans la langue choisie (langue.js) : les verifications des etapes comparent au texte traduit.
const trad = t => (typeof window.tr === 'function' ? window.tr(t) : t);
const panneauOuvert = (btnId) => { const b = bouton(btnId); return !!b && !b.classList.contains('inactif'); };
function ouvrir(btnId) { const b = bouton(btnId); if (b && b.classList.contains('inactif')) b.click(); }

// Ligne de la boite a outils (colonne de categories) portant ce nom.
function categorie(nom) {
    for (const e of document.querySelectorAll('.blocklyToolboxCategoryContainer')) {
        const lib = $('.blocklyToolboxCategoryLabel', e);
        // En anglais (langue.js), le libelle affiche est traduit : on compare aux deux
        if (lib && (lib.textContent.trim() === nom || lib.textContent.trim() === trad(nom))) return e;
    }
    return null;
}

// Zone qui englobe plusieurs elements (pour eclairer deux boutons voisins d'un coup). Elle se comporte comme un
// element pour la visite : rectangle (getBoundingClientRect) et parent (closest) du premier element.
function zone(...selecteurs) {
    const els = selecteurs.map(s => (typeof s === 'string' ? $(s) : s)).filter(e => e && e.getBoundingClientRect().width > 0);
    if (!els.length) return null;
    return {
        closest: s => els[0].closest(s),
        scrollIntoView: o => els[0].scrollIntoView(o),
        getBoundingClientRect: () => {
            const rs = els.map(e => e.getBoundingClientRect());
            const g = Math.min(...rs.map(r => r.left)), h = Math.min(...rs.map(r => r.top));
            const d = Math.max(...rs.map(r => r.right)), b = Math.max(...rs.map(r => r.bottom));
            return { left: g, top: h, right: d, bottom: b, width: d - g, height: b - h };
        },
    };
}

const blocs = () => (window.workspace ? window.workspace.getAllBlocks(false) : []);
const racineEst = (b, types) => types.includes(b.getRootBlock().type);
// Fiche du bloc (« Expliquer ce bloc ») ou, a defaut de fiche, ancienne fenetre d'aide
const ficheOuverte = () => ['#voile-fiche', '#voile-aide'].some(s => { const v = $(s); return !!v && v.classList.contains('ouvert'); });
function fermerFiche() {
    const v = $('#voile-fiche');
    if (v && v.classList.contains('ouvert')) { const f = $('#fiche-fermer'); if (f) f.click(); }
    const a = $('#voile-aide');
    if (a && a.classList.contains('ouvert')) { const f = $('#aide-fermer'); if (f) f.click(); }
}


// ---------- visites propres à la Galaxia (textes réécrits ; le moteur, plus bas, est celui de la micro:bit) ----------
const ETAPES_GENERAL = [
    {
        titre: 'Bienvenue',
        texte: 'Cette visite guidée présente les outils du logiciel, en 11 étapes. Vous pouvez manipuler le logiciel ' +
            'pendant la visite. « Suivant » passe à l\'étape d\'après sans rien faire, « Quitter » (ou la touche Échap) ' +
            'arrête la visite ; le menu « Aide » > « Visite guidée » la relance quand vous voulez.',
    },
    {
        titre: '1. Les catégories de blocs',
        texte: 'Les blocs sont rangés par catégories dans cette colonne : Affichage, Boutons et touches, Capteurs, Son, ' +
            'Radio… Cliquer sur une catégorie ouvre la liste de ses blocs. Les blocs se prennent avec la souris et se ' +
            'déposent dans la grande zone de droite.',
        cible: () => $('.blocklyToolbox'),
        consigne: 'Cliquez sur « Affichage » pour voir ses blocs.',
        attendre: () => {
            const boite = window.workspace && window.workspace.getToolbox && window.workspace.getToolbox();
            const tiroir = boite && boite.getFlyout && boite.getFlyout();
            return !!(tiroir && tiroir.isVisible());
        },
    },
    {
        titre: '2. Votre premier programme',
        texte: 'Un programme commence par le bloc « au démarrage » (exécuté une fois) et le bloc « répéter ' +
            'indéfiniment » (exécuté en boucle), tous deux dans la catégorie Programme. Les autres blocs s\'emboîtent ' +
            'dedans, comme des pièces de puzzle. Un bloc posé seul, hors de ces blocs, est grisé et n\'est pas exécuté.',
        cible: '#blocklyDiv',
        consigne: 'Glissez le bloc « afficher » (catégorie Affichage) dans le bloc « au démarrage ».',
        attendre: () => blocs().some(b => b.type === 'g_afficher' && racineEst(b, ['g_au_demarrage', 'g_toujours'])),
    },
    {
        titre: '3. Le code MicroPython',
        texte: 'Pendant que vous placez des blocs, leur traduction en MicroPython (le vrai code qui tourne sur la ' +
            'Galaxia) apparaît ici, en direct. Le bouton « Code » de la barre d\'outils affiche ou masque ce panneau.',
        cible: '#code-container',
        avant: () => ouvrir('btn-vue-code'),
    },
    {
        titre: '4. Le simulateur',
        texte: 'Cette carte Galaxia virtuelle exécute votre programme sans matériel : écran, LED couleur, boutons A et B, ' +
            'touches sensitives, son. Sous la carte, les curseurs règlent les capteurs simulés (accélération, lumière, ' +
            'température…) et la section suivante simule les gestes, la radio, les broches et les modules.',
        cible: '#simulator-container',
        avant: () => ouvrir('btn-vue-simu'),
    },
    {
        titre: '5. Lancer la simulation',
        texte: 'Ce bouton démarre le programme sur la carte virtuelle ; pendant la simulation, il sert à l\'arrêter.',
        cible: '#tb-lancer',
        avant: () => ouvrir('btn-vue-simu'),
        consigne: 'Cliquez sur « Lancer la simulation » : votre texte s\'affiche sur l\'écran de la carte.',
        attendreClic: '#tb-lancer',
    },
    {
        titre: '6. Boutons, touches et gestes',
        texte: 'Cliquez sur les boutons A et B ou sur les touches haut, bas, gauche et droite de la carte virtuelle pour ' +
            'tester les blocs « quand le bouton… » et « quand la touche… ». « Secouer la carte » déclenche le geste ' +
            '« secouée » (catégorie Capteurs).',
        cible: () => zone('#carte', '#simulateur-actions'),
        avant: () => ouvrir('btn-vue-simu'),
    },
    {
        titre: '7. La console',
        texte: 'Le bloc « afficher » écrit aussi ses messages ici, depuis le simulateur ou depuis la vraie carte branchée ' +
            'en USB (bouton « Connecter »). L\'onglet « Graphique » trace les nombres affichés en courbes.',
        cible: '#btn-vue-console',
        consigne: 'Cliquez sur le bouton « Console », dans la barre d\'outils.',
        attendre: () => panneauOuvert('btn-vue-console'),
    },
    {
        titre: '8. Enregistrer et ouvrir',
        texte: 'Le menu « Fichier » commence un nouveau projet, ouvre ou enregistre le programme (.json) et télécharge ' +
            'le code Python (.py). Le nom du programme, affiché à côté, devient le nom du fichier : cliquez dessus pour ' +
            'le changer. Le bouton appareil photo enregistre une image des blocs.',
        cible: () => zone('#menu-fichier-btn', '#tb-nomfichier'),
    },
    {
        titre: '9. Envoyer sur la carte',
        texte: 'Branchez la Galaxia en USB, cliquez sur le bouton à côté de « Galaxia » pour la connecter, puis sur ' +
            '« Téléverser » : le programme est écrit dans le fichier code.py de la carte (Chrome ou Edge). La visite ' +
            '« Transférer sur la carte » (menu « Aide ») détaille chaque étape.',
        cible: () => zone('#port-group', '#btn-envoyer'),
    },
    {
        titre: '10. Retrouver un bloc',
        texte: 'Tapez quelques lettres dans « Rechercher un bloc » (« servo », « LED », « attendre »…) : les blocs ' +
            'correspondants s\'affichent, prêts à être glissés.',
        cible: '#recherche-blocs',
    },
    {
        titre: '11. Affichage et aide',
        texte: 'Le menu « Affichage » règle le thème (clair ou sombre), le contraste et les décors de saison. Les flèches ' +
            'de la barre du haut défont et refont.',
        cible: () => zone('#menu-affichage-btn', '#btn-annuler', '#btn-refaire'),
    },
    {
        titre: 'C\'est terminé',
        texte: 'Vous connaissez l\'essentiel. Le menu « Aide » relance cette visite, ou celles de la console et du ' +
            'transfert sur la carte, à tout moment.',
    },
];

const ETAPES_CONSOLE = [
    {
        titre: 'La console',
        texte: 'Cette visite montre la console : les messages du programme, les courbes et la connexion à la carte, en 4 étapes.',
    },
    {
        titre: '1. Ouvrir la console',
        texte: 'Le bouton « Console » de la barre d\'outils affiche la console en bas de l\'écran.',
        cible: '#btn-vue-console',
        consigne: 'Cliquez sur « Console ».',
        attendre: () => panneauOuvert('btn-vue-console'),
    },
    {
        titre: '2. Les messages',
        texte: 'Le bloc « afficher » y écrit une ligne, depuis le simulateur (en vert) ou depuis la vraie carte. ' +
            '« Effacer » vide la console.',
        cible: '#console-panneau',
        avant: () => ouvrir('btn-vue-console'),
    },
    {
        titre: '3. Le graphique',
        texte: 'L\'onglet « Graphique » trace en courbes les nombres affichés, un par ligne, ou sous la forme ' +
            '« temp:21 lum:40 » pour plusieurs courbes. Les mesures s\'exportent en image ou en tableau.',
        cible: '#onglet-console-graphique',
        avant: () => ouvrir('btn-vue-console'),
        consigne: 'Cliquez sur « Graphique ».',
        attendreClic: '#onglet-console-graphique',
    },
    {
        titre: '4. La carte',
        texte: '« Connecter » relie la Galaxia branchée en USB : ses messages arrivent ici, et la ligne du bas envoie des ' +
            'commandes Python à la carte. « Interrompre » arrête le programme qui tourne sur la carte.',
        cible: '#console-boutons',
        avant: () => ouvrir('btn-vue-console'),
    },
    {
        titre: 'C\'est terminé',
        texte: 'Le menu « Aide » relance cette visite à tout moment.',
    },
];

const ETAPES_TRANSFERT = [
    {
        titre: 'Transférer sur la carte',
        texte: 'Cette visite explique comment envoyer votre programme sur une vraie carte Galaxia, en 4 étapes. Il faut ' +
            'Chrome ou Edge sur ordinateur, et une carte équipée du logiciel MicroPython de Thingz (sinon, la mettre à ' +
            'jour depuis play.thingz.co).',
    },
    {
        titre: '1. Brancher la carte',
        texte: 'Reliez la Galaxia à l\'ordinateur avec son câble USB. Fermez les autres logiciels qui pourraient utiliser ' +
            'la carte (play.thingz.co, éditeur blocs…) : un seul logiciel à la fois peut lui parler.',
    },
    {
        titre: '2. Connecter',
        texte: 'Ce bouton ouvre la fenêtre du navigateur qui liste les cartes branchées : choisissez la Galaxia, puis ' +
            '« Connexion ».',
        cible: '#port-group',
        consigne: 'Cliquez sur le bouton à droite de « Galaxia » et choisissez la carte.',
        attendre: () => document.body.classList.contains('carte-connectee'),
    },
    {
        titre: '3. Téléverser',
        texte: '« Téléverser » écrit le programme dans le fichier code.py de la carte, puis la redémarre : le programme ' +
            'démarre tout seul, et redémarrera à chaque mise sous tension.',
        cible: '#btn-envoyer',
        consigne: 'Cliquez sur « Téléverser ».',
        attendreClic: '#btn-envoyer',
    },
    {
        titre: '4. Suivre le programme',
        texte: 'La console affiche la progression puis les messages de la carte. En cas d\'échec, un message rouge en ' +
            'donne la raison ; « Interrompre » puis « Téléverser » permet de réessayer.',
        cible: '#console-panneau',
        avant: () => ouvrir('btn-vue-console'),
    },
    {
        titre: 'C\'est terminé',
        texte: 'Le menu « Aide » > « Transférer sur la carte » relance cette visite à tout moment.',
    },
];
const ETAPES_IA = [], ETAPES_CLIC_DROIT = [];   // visites de la micro:bit non reprises
const menuContextuel = () => { const m = $('.blocklyContextMenu'); return m && m.offsetWidth > 0 ? m : null; };

let ETAPES = ETAPES_GENERAL;

// ---------- decor : menu du clic droit simule ----------
const echapper = t => String(t).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
const texteOption = t => (typeof t === 'string' ? t : (t && t.textContent) || '');
function retirerDecor() { document.querySelectorAll('.tuto-faux').forEach(el => el.remove()); }

/** Le bloc montre par le menu simule : le premier qui n'est ni « au démarrage » ni « répéter indéfiniment », sinon le premier. */
function blocExemple() {
    const w = window.workspace;
    if (!w) return null;
    const tous = w.getTopBlocks(true).flatMap(t => t.getDescendants(true)).filter(b => !b.isShadow());
    const b = tous.find(x => x.type !== 'au_demarrage' && x.type !== 'boucle_infinie') || tous[0];
    return b && b.getSvgRoot() ? b : null;
}

/** Menu simule : ses choix sont ceux que Blockly afficherait vraiment, dans la langue choisie. */
function fauxMenu(type, surligne) {
    let choix = [], x, y;
    const w = window.workspace;
    if (!w) return;
    if (type === 'bloc') {
        const b = blocExemple();
        if (!b) return;
        const r = b.getSvgRoot().getBoundingClientRect();
        x = r.left + Math.min(70, r.width / 2);
        y = r.top + Math.min(16, r.height / 2);
        try { choix = b.generateContextMenu().map(o => ({ texte: texteOption(o.text), actif: o.enabled !== false })); }
        catch (e) { choix = []; }
    } else {
        const z = $('#blocklyDiv');
        if (!z) return;
        const r = z.getBoundingClientRect();
        x = r.left + r.width * 0.6;
        y = r.top + Math.min(r.height * 0.45, 260);
        try {
            choix = Blockly.ContextMenuRegistry.registry
                .getContextMenuOptions(Blockly.ContextMenuRegistry.ScopeType.WORKSPACE, { workspace: w })
                .map(o => ({ texte: texteOption(o.text), actif: o.enabled !== false }));
        } catch (e) { choix = []; }
    }
    if (!choix.length) return;
    const menu = document.createElement('div');
    menu.className = 'tuto-faux tuto-faux-menu';
    menu.setAttribute('aria-hidden', 'true');
    menu.setAttribute('data-i18n-non', '');              // deja dans la langue choisie (textes de Blockly)
    menu.innerHTML = choix.map(c => '<div class="' + (surligne && surligne.test(c.texte) ? 'surligne' : (c.actif ? '' : 'inactif'))
        + '">' + echapper(c.texte) + '</div>').join('');
    document.body.appendChild(menu);
    menu.style.left = Math.max(8, Math.min(x + 4, innerWidth - menu.offsetWidth - 8)) + 'px';
    menu.style.top = Math.max(8, Math.min(y + 4, innerHeight - menu.offsetHeight - 8)) + 'px';
    // Le pointeur de la souris, la ou l'on a « cliqué » avec le bouton droit
    const curseur = document.createElement('div');
    curseur.className = 'tuto-faux tuto-faux-curseur';
    curseur.setAttribute('aria-hidden', 'true');
    curseur.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 2l7 19 2.6-7.4L20 11z" '
        + 'fill="#000" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    curseur.style.left = (x - 3) + 'px';
    curseur.style.top = (y - 2) + 'px';
    document.body.appendChild(curseur);
}

/** Pose le decor d'une etape. Le menu simule n'est montre que tant que l'eleve n'a ni ouvert le vrai menu, ni fait l'action. */
function appliquerDecor(etape) {
    retirerDecor();
    const d = etape && etape.decor;
    if (!d || !actif) return;
    if (d.menu && !menuContextuel() && !attenteFaite && !ficheOuverte()) fauxMenu(d.menu, d.surligne);
}

// ---------- interface ----------
let actif = false;
let indice = 0;
let voile = null, spot = null, bulle = null, minuteur = null, attenteFaite = false, clicAttendu = false;

function creer() {
    voile = document.createElement('div');
    voile.id = 'tuto-voile';
    spot = document.createElement('div');
    spot.id = 'tuto-spot';
    bulle = document.createElement('div');
    bulle.id = 'tuto-bulle';
    bulle.setAttribute('role', 'dialog');
    bulle.setAttribute('aria-live', 'polite');
    bulle.innerHTML =
        '<div id="tuto-compteur"></div>' +
        '<h4 id="tuto-titre"></h4>' +
        '<p id="tuto-texte"></p>' +
        '<p id="tuto-consigne"></p>' +
        '<p id="tuto-fait">✓ Bien joué !</p>' +
        '<div id="tuto-boutons">' +
        '<button id="tuto-quitter" class="btn-vue">Quitter</button>' +
        '<span id="tuto-nav">' +
        '<button id="tuto-precedent" class="btn-vue">← Précédent</button>' +
        '<button id="tuto-suivant" class="btn-vue">Suivant →</button>' +
        '</span></div>';
    document.body.append(voile, spot, bulle);
    $('#tuto-quitter', bulle).addEventListener('click', arreter);
    $('#tuto-precedent', bulle).addEventListener('click', () => aller(indice - 1));
    $('#tuto-suivant', bulle).addEventListener('click', () => (indice >= ETAPES.length - 1 ? arreter() : aller(indice + 1)));
}

function cibleDe(etape) {
    if (!etape.cible) return null;
    try {
        let c = typeof etape.cible === 'function' ? etape.cible() : $(etape.cible);
        if (!c) return null;
        // Fenetre IA : une cible dans un onglet affiche cet onglet ; une cible hors de la fenetre la ferme (elle la cacherait).
        const onglet = c.closest && c.closest('#ia-panneau .ia-colonne');
        if (onglet && window.iaOnglet) window.iaOnglet(onglet.dataset.genre);
        else if (!(c.closest && c.closest('#ia-panneau')) && etape.cible !== '#btn-vue-ia' && window.fermerPanneauIA) window.fermerPanneauIA();
        const r = c.getBoundingClientRect();
        return r.width > 0 && r.height > 0 ? c : null;
    } catch (erreur) {
        return null;
    }
}

function placer() {
    if (!actif) return;
    const etape = ETAPES[indice];
    const c = cibleDe(etape);
    const vw = window.innerWidth, vh = window.innerHeight;
    const r0 = c ? c.getBoundingClientRect() : null;
    // Cadre de mise en evidence : marge reduite pour les petits elements serres (ligne de categorie, bouton),
    // sinon il deborde sur les voisins et semble les entourer aussi.
    const marge = r0 && r0.height < 40 ? 3 : 8;
    if (!c) {
        spot.style.display = 'none';
        voile.style.display = 'block';
        bulle.style.left = Math.max(12, (vw - bulle.offsetWidth) / 2) + 'px';
        bulle.style.top = Math.max(12, (vh - bulle.offsetHeight) / 3) + 'px';
        return;
    }
    voile.style.display = 'none';          // le voile est porte par l'ombre du cadre de mise en evidence
    const r = c.getBoundingClientRect();
    const x = Math.max(0, r.left - marge), y = Math.max(0, r.top - marge);
    const l = Math.min(vw - x, r.width + 2 * marge), h = Math.min(vh - y, r.height + 2 * marge);
    Object.assign(spot.style, { display: 'block', left: x + 'px', top: y + 'px', width: l + 'px', height: h + 'px' });
    const bw = bulle.offsetWidth, bh = bulle.offsetHeight;
    // Cote prefere : sous la cible, sinon au-dessus (alignee a gauche puis a droite), a droite, a gauche, sinon dans la cible.
    const essais = [
        [r.left, r.bottom + marge + 6],
        [r.left, r.top - bh - marge - 6],
        [r.right - bw, r.bottom + marge + 6],          // cible collee au bord droit : bulle alignee sur son bord droit
        [r.right - bw, r.top - bh - marge - 6],
        [r.right + marge + 6, r.top],
        [r.left - bw - marge - 6, r.top],
        [r.left + 16, r.top + 16],
    ];
    let pos = essais[essais.length - 1];
    for (const [px, py] of essais) {
        if (px >= 8 && py >= 8 && px + bw <= vw - 8 && py + bh <= vh - 8) { pos = [px, py]; break; }
    }
    // Menu simule : la bulle ne doit pas le cacher ; s'ils se chevauchent, elle passe de l'autre cote de l'ecran.
    const faux = $('.tuto-faux-menu');
    if (faux) {
        const m = faux.getBoundingClientRect();
        const chevauche = !(pos[0] + bw < m.left || pos[0] > m.right || pos[1] + bh < m.top || pos[1] > m.bottom);
        if (chevauche) pos = [m.left > vw / 2 ? 8 : vw - bw - 8, Math.max(8, Math.min(m.top, vh - bh - 8))];
    }
    bulle.style.left = Math.min(Math.max(8, pos[0]), Math.max(8, vw - bw - 8)) + 'px';
    bulle.style.top = Math.min(Math.max(8, pos[1]), Math.max(8, vh - bh - 8)) + 'px';
}

function aller(i) {
    if (i < 0 || i >= ETAPES.length) return;
    indice = i;
    attenteFaite = false;
    retirerDecor();
    const etape = ETAPES[i];
    clicAttendu = false;
    if (etape.attendreClic) {
        const el = $(etape.attendreClic);
        if (el) el.addEventListener('click', () => { if (indice === i) clicAttendu = true; }, { once: true });
    }
    try { if (etape.avant) etape.avant(); } catch (erreur) { /* l'etape s'affiche quand meme */ }
    $('#tuto-compteur', bulle).textContent = i === 0 || i === ETAPES.length - 1 ? '' : 'Étape ' + i + ' / ' + (ETAPES.length - 2);
    $('#tuto-titre', bulle).textContent = etape.titre;
    $('#tuto-texte', bulle).textContent = etape.texte;
    const consigne = $('#tuto-consigne', bulle);
    consigne.textContent = etape.consigne ? '▸ ' + etape.consigne : '';
    consigne.style.display = etape.consigne ? 'block' : 'none';
    $('#tuto-fait', bulle).style.display = 'none';
    $('#tuto-precedent', bulle).style.visibility = i === 0 ? 'hidden' : 'visible';
    const suivant = $('#tuto-suivant', bulle);
    suivant.textContent = i === 0 ? 'Commencer →' : i === ETAPES.length - 1 ? 'Terminer' : 'Suivant →';
    suivant.classList.remove('pret');
    // Les panneaux mettent un instant a s'ouvrir : on place la bulle (et le decor) apres leur mise en page.
    // Cible dans le panneau IA (a defilement) : on la ramene dans la zone visible, une seule fois par etape.
    setTimeout(() => {
        const c = cibleDe(etape);
        // Idem pour une ligne de la colonne de categories (« IA » est en bas : avec les extensions, elle sortait de l'ecran).
        if (c && c.closest && (c.closest('#ia-panneau') || c.closest('.blocklyToolbox'))) c.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        if (indice === i) appliquerDecor(etape);
        placer();
    }, 150);
    placer();
    setTimeout(placer, 120);
    setTimeout(placer, 450);
}

function surveiller() {
    if (!actif) return;
    const etape = ETAPES[indice];
    // Le vrai menu (ou la fiche) remplace le menu simule
    if ($('.tuto-faux') && (menuContextuel() || ficheOuverte() || attenteFaite)) retirerDecor();
    placer();
    if ((etape.attendre || etape.attendreClic) && !attenteFaite) {
        let fait = false;
        try { fait = etape.attendreClic ? clicAttendu : !!etape.attendre(); } catch (erreur) { fait = false; }
        if (fait) {
            attenteFaite = true;
            retirerDecor();
            $('#tuto-fait', bulle).style.display = 'block';
            $('#tuto-suivant', bulle).classList.add('pret');
            placer();
        }
    }
}

function demarrer(parcours) {
    if (actif) return;
    ETAPES = parcours || ETAPES_GENERAL;
    if (!voile) creer();
    actif = true;
    document.body.classList.add('tuto-actif');
    voile.style.display = spot.style.display = bulle.style.display = 'block';
    minuteur = setInterval(surveiller, 300);
    aller(0);
}

function arreter() {
    if (!actif) return;
    actif = false;
    clearInterval(minuteur);
    retirerDecor();
    document.body.classList.remove('tuto-actif');
    voile.style.display = spot.style.display = bulle.style.display = 'none';
}

// Seule entree : menu Aide. (Re)demarre toujours la visite depuis le debut.
const btnMenu = bouton('tuto-menu-btn');
if (btnMenu) btnMenu.addEventListener('click', () => { arreter(); demarrer(ETAPES_GENERAL); });
const btnMenuConsole = bouton('tuto-console-menu-btn');
if (btnMenuConsole) btnMenuConsole.addEventListener('click', () => { arreter(); demarrer(ETAPES_CONSOLE); });
const btnMenuClicDroit = bouton('tuto-clicdroit-menu-btn');
if (btnMenuClicDroit) btnMenuClicDroit.addEventListener('click', () => { arreter(); demarrer(ETAPES_CLIC_DROIT); });
const btnMenuTransfert = bouton('tuto-transfert-menu-btn');
if (btnMenuTransfert) btnMenuTransfert.addEventListener('click', () => { arreter(); demarrer(ETAPES_TRANSFERT); });
const btnMenuIA = bouton('tuto-ia-menu-btn');
if (btnMenuIA) btnMenuIA.addEventListener('click', () => { arreter(); demarrer(ETAPES_IA); });
window.addEventListener('resize', () => { placer(); if (actif) appliquerDecor(ETAPES[indice]); });
// Echap arrete la visite, SAUF s'il sert a fermer autre chose (menu contextuel, fiche d'un bloc) : phase de capture,
// pour lire l'etat avant que ces elements ne se ferment.
document.addEventListener('keydown', e => {
    if (e.key !== 'Escape' || !actif) return;
    if (menuContextuel() || ficheOuverte()) return;
    arreter();
}, true);

// ---------- message d'accueil : propose de « visiter » le menu Aide ----------
// Affiche a chaque demarrage, sous le bouton Aide, sauf si l'utilisateur a coche « Ne plus
// afficher ». Cliquer « Ouvrir le menu Aide » ouvre le menu et fait clignoter les visites.
const CLE_ACCUEIL = 'tuto-accueil-masque';
function accueilMasque() { try { return localStorage.getItem(CLE_ACCUEIL) === '1'; } catch (e) { return false; } }
function memoriserAccueilMasque() { try { localStorage.setItem(CLE_ACCUEIL, '1'); } catch (e) { /* stockage indisponible */ } }

let accueil = null;
function placerAccueil() {
    const cible = bouton('menu-aide-btn');
    if (!accueil || !cible) return;
    const r = cible.getBoundingClientRect();
    accueil.style.left = Math.max(8, Math.min(r.left, window.innerWidth - accueil.offsetWidth - 8)) + 'px';
    accueil.style.top = (r.bottom + 14) + 'px';
    const fleche = $('#tuto-accueil-fleche', accueil);
    if (fleche) fleche.style.left = Math.max(12, r.left + r.width / 2 - parseFloat(accueil.style.left) - 8) + 'px';
}
function fermerAccueil() {
    if (!accueil) return;
    if ($('#tuto-accueil-masquer', accueil).checked) memoriserAccueilMasque();
    accueil.remove();
    accueil = null;
    const cible = bouton('menu-aide-btn');
    if (cible) cible.classList.remove('tuto-clignote');
    window.removeEventListener('resize', placerAccueil);
}
function mettreEnAvantEntrees() {
    const entrees = ['tuto-menu-btn', 'tuto-console-menu-btn', 'tuto-transfert-menu-btn'].map(bouton).filter(Boolean);
    entrees.forEach(e => e.classList.add('tuto-clignote'));
    const arret = () => entrees.forEach(e => e.classList.remove('tuto-clignote'));
    entrees.forEach(e => e.addEventListener('click', arret, { once: true }));
    const panneau = bouton('menu-aide-panneau');
    if (panneau) {
        const veille = setInterval(() => { if (!panneau.classList.contains('visible')) { arret(); clearInterval(veille); } }, 500);
    }
}
function afficherAccueil() {
    if (accueil || actif || accueilMasque() || !bouton('menu-aide-btn')) return;
    if (document.documentElement.dataset.editeur) return;   // multi-editeur radio : pas d'accueil dans chaque carte
    accueil = document.createElement('div');
    accueil.id = 'tuto-accueil';
    accueil.setAttribute('role', 'dialog');
    accueil.innerHTML =
        '<span id="tuto-accueil-fleche"></span>' +
        '<h4>Bienvenue</h4>' +
        '<p>Des <b>visites guidées</b> vous expliquent le logiciel pas à pas : visite générale, intelligence artificielle, ' +
        'console et transfert sur la carte. Elles se trouvent dans le menu <b>Aide</b>. Voulez-vous le visiter ?</p>' +
        '<label id="tuto-accueil-label"><input type="checkbox" id="tuto-accueil-masquer"> Ne plus afficher ce message</label>' +
        '<div id="tuto-accueil-boutons">' +
        '<button id="tuto-accueil-plus-tard" class="btn-vue">Plus tard</button>' +
        '<button id="tuto-accueil-ouvrir" class="btn-vue pret">Ouvrir le menu Aide</button>' +
        '</div>';
    document.body.appendChild(accueil);
    placerAccueil();
    const cible = bouton('menu-aide-btn');
    cible.classList.add('tuto-clignote');
    window.addEventListener('resize', placerAccueil);
    $('#tuto-accueil-plus-tard', accueil).addEventListener('click', fermerAccueil);
    $('#tuto-accueil-ouvrir', accueil).addEventListener('click', e => {
        e.stopPropagation();                         // sinon le clic « hors menu » le refermerait aussitot
        fermerAccueil();
        const panneau = bouton('menu-aide-panneau');
        if (panneau && !panneau.classList.contains('visible')) cible.click();
        mettreEnAvantEntrees();
    });
    // Ouvrir le menu soi-meme vaut reponse : le message n'a plus lieu d'etre.
    cible.addEventListener('click', () => fermerAccueil(), { once: true });
}
document.addEventListener('keydown', e => { if (e.key === 'Escape' && accueil) fermerAccueil(); });
setTimeout(afficherAccueil, 1200);

window.tutoTest = { cibleDe, demarrer, arreter, aller, ETAPES_GENERAL, ETAPES_IA, ETAPES_CONSOLE, ETAPES_CLIC_DROIT, ETAPES_TRANSFERT, etapes: () => ETAPES, etat: () => ({ actif, indice, attenteFaite, accueil: !!accueil }), categorie, afficherAccueil, fermerAccueil, CLE_ACCUEIL };

})();
