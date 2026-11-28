// graphique.js (Galaxia) : onglet Graphique de la console. Le traceur (lecture des nombres de la console, échelles,
// courbes, légende) est repris tel quel de un.js micro:bit (commit 5a2868d) ; seuls l'environnement (console Galaxia)
// et les exports Image / CSV sont propres à la Galaxia.
'use strict';
(function () {
const consoleSortie = document.getElementById('console-sortie');
const NOMS_SOURCES = { sim: 'Simulateur', carte: 'Carte' };
if (!window.tr) window.tr = (texte, valeurs) => String(texte).replace(/\{(\w+)\}/g, (m, k) => (valeurs && k in valeurs ? valeurs[k] : m));

// ---- Graphique : courbes des valeurs numeriques de la console ----
// Dessine sur un canevas, sans bibliotheque (marche hors ligne). Il lit les
// lignes DEJA presentes dans la console (comme l'export Excel), donc
// simulateur et vraie carte sont traites pareil. Formats reconnus, un par ligne :
//   21.5            un nombre            -> serie "Valeur"
//   (12, 40, 7)     n-uplet (aussi 12,40,7 ou 12 40 7, comme le traceur de Mu)
//                                        -> series "Serie 1", "Serie 2"...
//   temp:21 lum:40  paires nom:valeur    -> une serie par nom (aussi nom=valeur)
// Une virgule collee entre deux chiffres est decimale (« 21,5 ») tant qu'il n'y
// a qu'un nombre ; un n-uplet separe ses valeurs par virgule, point-virgule ou espace.
const CHIFFRES = '[-+]?(?:\\d+(?:\\.\\d+)?|\\.\\d+)(?:[eE][-+]?\\d+)?';
const RE_UN_NOMBRE = new RegExp('^[-+]?(?:\\d+(?:[.,]\\d+)?|[.,]\\d+)(?:[eE][-+]?\\d+)?$');
const RE_VALEUR = new RegExp('^' + CHIFFRES + '$');
const RE_PAIRE = new RegExp('([\\p{L}_][\\p{L}\\p{N}_ -]*?)\\s*[:=]\\s*(' + CHIFFRES + ')', 'gu');
const COULEURS_COURBES = ['#4fc3f7', '#ff8a65', '#81c784', '#ffd54f', '#ba68c8', '#4db6ac', '#f06292', '#a1887f'];
const MAX_POINTS_COURBE = 600;

function extraireMesures(texte) {
    const t = texte.trim();
    if (!t) return [];
    if (RE_UN_NOMBRE.test(t)) return [[window.tr('Valeur'), Number(t.replace(',', '.'))]];
    const entre = /^\(.*\)$/.test(t) ? t.slice(1, -1).trim() : t;
    const morceaux = entre.split(/\s*[;,]\s*|\s+/).filter(m => m !== '');
    if (morceaux.length > 1 && morceaux.every(m => RE_VALEUR.test(m))) {
        return morceaux.map((m, i) => [window.tr('Série {n}', { n: i + 1 }), Number(m)]);
    }
    const paires = [];
    let trouve;
    RE_PAIRE.lastIndex = 0;
    while ((trouve = RE_PAIRE.exec(t)) !== null) paires.push([trouve[1].trim(), Number(trouve[2])]);
    return paires;
}

/** Blocs Graphique : series tirees des commandes #G| (voir graph_tracer), ou null s'il n'y en a aucune. Les
    points gardent leur X (pas de remise a zero) ; « effacer » oublie tout ce qui precede ; entre « arreter » et
    « reprendre », les points sont ignores, et le premier point apres la reprise n'est pas relie au precedent. */
// « Effacer » de l'onglet Graphique : les lignes recues avant cet instant ne sont plus tracees (la console les garde).
let debutGraphique = 0;
const avantEffacement = l => (Number(l.dataset.t) || 0) < debutGraphique;
function collecterCommandesGraphique() {
    const commandes = Array.from(consoleSortie.querySelectorAll('.console-ligne.console-commande'));
    if (!commandes.length) return null;
    const sources = new Set(commandes.map(l => l.dataset.src));
    const parCle = new Map(), arrete = {}, saut = {};
    let axes = null;
    commandes.forEach(l => {
        const champs = l.textContent.split('|'), src = l.dataset.src;
        if (avantEffacement(l) && champs[1] !== 'A') return;
        switch (champs[1]) {
            case 'E': parCle.clear(); break;   // les noms des axes restent
            case 'A': axes = { x: champs[2] || '', y: champs[3] || '' }; break;
            case 'S': arrete[src] = true; break;
            case 'R': if (arrete[src]) { arrete[src] = false; saut[src] = true; } break;
            case 'P': {
                const x = Number(champs[3]), y = Number(champs[4]);
                if (arrete[src] || !Number.isFinite(x) || !Number.isFinite(y)) break;
                const nom = champs[2] || 'Courbe 1';
                const cle = sources.size > 1 ? (NOMS_SOURCES[src] || src) + ' · ' + nom : nom;
                if (!parCle.has(cle)) parCle.set(cle, { nom: cle, points: [] });
                parCle.get(cle).points.push({ t: x, v: y, saut: !!saut[src] });
                break;
            }
        }
        if (champs[1] === 'P' && !arrete[src]) saut[src] = false;
    });
    const series = Array.from(parCle.values()).map(s => {
        if (s.points.length > MAX_POINTS_COURBE) s.points = s.points.slice(-MAX_POINTS_COURBE);
        return s;
    });
    return { series, axes };
}

/** Series { nom, points: [{t, v}] } tirees des lignes de la console, t en secondes depuis la premiere mesure. */
function collecterSeries() {
    if (!consoleSortie) return [];
    const mesures = [];
    consoleSortie.querySelectorAll('.console-ligne').forEach(l => {
        if (l.dataset.src === 'info' || l.classList.contains('console-commande') || avantEffacement(l)) return;
        const t = Number(l.dataset.t) || 0;
        extraireMesures(l.textContent).forEach(([nom, v]) => {
            if (Number.isFinite(v)) mesures.push({ t, v, nom, source: l.dataset.src });
        });
    });
    if (!mesures.length) return [];
    // Simulateur ET carte presents : on prefixe le nom pour ne pas melanger leurs courbes.
    const sources = new Set(mesures.map(m => m.source));
    const t0 = Math.min(...mesures.map(m => m.t));
    const parCle = new Map();
    mesures.forEach(m => {
        const cle = sources.size > 1 ? (NOMS_SOURCES[m.source] || m.source) + ' · ' + m.nom : m.nom;
        if (!parCle.has(cle)) parCle.set(cle, { nom: cle, points: [] });
        parCle.get(cle).points.push({ t: (m.t - t0) / 1000, v: m.v });
    });
    return Array.from(parCle.values()).map(s => {
        if (s.points.length > MAX_POINTS_COURBE) s.points = s.points.slice(-MAX_POINTS_COURBE);
        return s;
    });
}

/** Graduations « rondes » : pas de 1, 2 ou 5 x 10^n couvrant [min, max] en ~n intervalles. */
function graduations(min, max, n) {
    const brut = (max - min) / n;
    const puissance = Math.pow(10, Math.floor(Math.log10(brut)));
    const reste = brut / puissance;
    const pas = (reste < 1.5 ? 1 : reste < 3 ? 2 : reste < 7 ? 5 : 10) * puissance;
    const valeurs = [];
    for (let v = Math.ceil(min / pas) * pas; v <= max + pas * 1e-9; v += pas) valeurs.push(Math.abs(v) < pas * 1e-9 ? 0 : v);
    return { valeurs, pas };
}
const formaterGraduation = (v, pas) => {
    const decimales = Math.max(0, Math.min(6, -Math.floor(Math.log10(pas))));
    return v.toFixed(decimales);
};

const zoneGraphique = document.getElementById('console-graphique');
const canevasConsole = document.getElementById('console-canevas');
let minuterieGraphique = null;
const graphiqueVisible = () => !!zoneGraphique && !zoneGraphique.classList.contains('replie');

function planifierGraphique() {
    if (!graphiqueVisible() || minuterieGraphique) return;
    // Regroupe les rafales de lignes : un seul dessin toutes les ~100 ms.
    minuterieGraphique = setTimeout(() => { minuterieGraphique = null; dessinerGraphique(); }, 100);
}

const choixFenetre = document.getElementById('graph-fenetre');
const graphVide = document.getElementById('graph-vide');
const graphEtat = document.getElementById('graph-etat');
const boutonsExportGraphique = ['btn-graph-image', 'btn-graph-csv', 'btn-graph-excel'].map(id => document.getElementById(id));
/** Ce que montre le graphique : series des blocs Graphique (sinon nombres de la console), limitees a la fenetre choisie
    dans « Afficher » (les N dernieres secondes de la mesure). Sert au dessin et aux exports. */
function donneesGraphique() {
    const commandes = collecterCommandesGraphique();
    let series = commandes ? commandes.series : collecterSeries();
    const fenetre = Number(choixFenetre ? choixFenetre.value : 0) || 0;
    if (fenetre > 0 && series.length) {
        const fin = Math.max(...series.map(s => s.points[s.points.length - 1].t));
        series = series.map(s => ({ nom: s.nom, points: s.points.filter(p => p.t >= fin - fenetre) })).filter(s => s.points.length);
    }
    return { commandes: !!commandes, series, axes: commandes && commandes.axes };
}
function etatGraphique(texte) { if (graphEtat) graphEtat.textContent = texte || ''; }
if (choixFenetre) choixFenetre.addEventListener('change', () => dessinerGraphique());

function dessinerGraphique() {
    if (!graphiqueVisible() || !canevasConsole) return;
    const largeur = zoneGraphique.clientWidth, hauteur = zoneGraphique.clientHeight;
    if (largeur < 20 || hauteur < 20) return;
    const ratio = window.devicePixelRatio || 1;
    if (canevasConsole.width !== Math.round(largeur * ratio) || canevasConsole.height !== Math.round(hauteur * ratio)) {
        canevasConsole.width = Math.round(largeur * ratio);
        canevasConsole.height = Math.round(hauteur * ratio);
    }
    const ctx = canevasConsole.getContext('2d');
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, largeur, hauteur);
    // Couleurs du theme en cours (sombre, clair, contraste eleve).
    const css = getComputedStyle(document.documentElement);
    const texte = css.getPropertyValue('--texte-saisie').trim() || '#d6e0ea';
    const trame = css.getPropertyValue('--bordure-chrome').trim() || '#555555';
    ctx.font = '11px sans-serif';
    ctx.textBaseline = 'middle';

    // Blocs Graphique presents : leurs courbes seules (X choisi par le programme, noms des axes) ; sinon les
    // nombres ecrits avec « afficher dans la console », en fonction du temps.
    const donnees = donneesGraphique();
    const commandes = donnees.commandes, series = donnees.series, axes = donnees.axes;
    // Aucune mesure : encadre d'aide (HTML, comme l'editeur Arduino R4) et exports grises.
    if (graphVide) graphVide.classList.toggle('replie', series.length > 0);
    boutonsExportGraphique.forEach(b => { if (b) b.disabled = !series.length; });
    if (series.length) {
        const n = series.reduce((total, s) => total + s.points.length, 0);
        etatGraphique(window.tr(n > 1 ? '{n} points' : '{n} point', { n }));
    } else etatGraphique('');
    if (!series.length) return;

    const haut = 22, bas = axes && axes.x ? 36 : 20, gauche = axes && axes.y ? 62 : 46, droite = 12;
    const suffixeX = commandes ? '' : ' s';
    const zw = largeur - gauche - droite, zh = hauteur - haut - bas;
    if (zw < 30 || zh < 20) return;
    let tmax = Math.max(...series.map(s => s.points[s.points.length - 1].t));
    let tmin = Math.min(...series.map(s => s.points[0].t));
    let vmin = Math.min(...series.map(s => Math.min(...s.points.map(p => p.v))));
    let vmax = Math.max(...series.map(s => Math.max(...s.points.map(p => p.v))));
    if (tmax - tmin < 1e-9) { tmin -= 1; tmax += 1; }
    if (vmax - vmin < 1e-9) { vmin -= 1; vmax += 1; }
    const marge = (vmax - vmin) * 0.06; vmin -= marge; vmax += marge;
    const X = t => gauche + (t - tmin) / (tmax - tmin) * zw;
    const Y = v => haut + (1 - (v - vmin) / (vmax - vmin)) * zh;

    // Grille et graduations
    ctx.lineWidth = 1; ctx.strokeStyle = trame; ctx.fillStyle = texte; ctx.textAlign = 'right';
    const gy = graduations(vmin, vmax, Math.max(2, Math.floor(zh / 28)));
    gy.valeurs.forEach(v => {
        const y = Math.round(Y(v)) + 0.5;
        ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.moveTo(gauche, y); ctx.lineTo(gauche + zw, y); ctx.stroke();
        ctx.globalAlpha = 1; ctx.fillText(formaterGraduation(v, gy.pas), gauche - 5, y);
    });
    ctx.textAlign = 'center';
    const gx = graduations(tmin, tmax, Math.max(2, Math.floor(zw / 70)));
    gx.valeurs.forEach(t => {
        const x = Math.round(X(t)) + 0.5;
        ctx.globalAlpha = 0.3; ctx.beginPath(); ctx.moveTo(x, haut); ctx.lineTo(x, haut + zh); ctx.stroke();
        ctx.globalAlpha = 1; ctx.fillText(formaterGraduation(t, gx.pas) + suffixeX, x, haut + zh + 10);
    });
    ctx.globalAlpha = 1; ctx.strokeStyle = texte;
    ctx.strokeRect(gauche + 0.5, haut + 0.5, zw, zh);
    // Noms des axes (bloc « nommer les axes ») : X sous les graduations, Y le long du bord gauche
    if (axes && axes.x) { ctx.textAlign = 'center'; ctx.fillText(axes.x, gauche + zw / 2, hauteur - 8); }
    if (axes && axes.y) {
        ctx.save(); ctx.translate(10, haut + zh / 2); ctx.rotate(-Math.PI / 2);
        ctx.textAlign = 'center'; ctx.fillText(axes.y, 0, 0); ctx.restore();
    }

    // Courbes
    ctx.save();
    ctx.beginPath(); ctx.rect(gauche, haut, zw, zh); ctx.clip();
    series.forEach((s, i) => {
        ctx.strokeStyle = ctx.fillStyle = COULEURS_COURBES[i % COULEURS_COURBES.length];
        ctx.lineWidth = 1.8; ctx.lineJoin = 'round';
        ctx.beginPath();
        // saut : premier point apres « reprendre la mesure », non relie au precedent
        s.points.forEach((p, k) => { if (k === 0 || p.saut) ctx.moveTo(X(p.t), Y(p.v)); else ctx.lineTo(X(p.t), Y(p.v)); });
        ctx.stroke();
        if (s.points.length <= 80) s.points.forEach(p => { ctx.beginPath(); ctx.arc(X(p.t), Y(p.v), 2.4, 0, Math.PI * 2); ctx.fill(); });
    });
    ctx.restore();

    // Legende : couleur, nom et derniere valeur
    ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    let x = gauche;
    series.forEach((s, i) => {
        const derniere = s.points[s.points.length - 1].v;
        const etiquette = s.nom + ' = ' + (Number.isInteger(derniere) ? derniere : derniere.toFixed(2));
        ctx.fillStyle = COULEURS_COURBES[i % COULEURS_COURBES.length];
        ctx.fillRect(x, haut / 2 - 4, 10, 8);
        ctx.fillStyle = texte;
        ctx.fillText(etiquette, x + 14, haut / 2);
        x += 14 + ctx.measureText(etiquette).width + 16;
    });
}

function afficherVueConsole(vue) {
    const graphique = vue === 'graphique';
    // La poignee de redimensionnement de la vue masquee est recopiee : on garde la meme hauteur.
    if (consoleSortie && zoneGraphique) {
        const h = (graphique ? consoleSortie : zoneGraphique).offsetHeight;
        if (h > 0) (graphique ? zoneGraphique : consoleSortie).style.height = h + 'px';
        consoleSortie.classList.toggle('replie', graphique);
        zoneGraphique.classList.toggle('replie', !graphique);
    }
    const barreTexte = document.getElementById('console-barre-texte');
    const barreGraphique = document.getElementById('console-barre-graphique');
    if (barreTexte) barreTexte.classList.toggle('replie', graphique);
    if (barreGraphique) barreGraphique.classList.toggle('replie', !graphique);
    const saisie = document.getElementById('console-saisie');
    if (saisie) saisie.classList.toggle('replie', graphique);
    const ongletTexte = document.getElementById('onglet-console-texte');
    const ongletGraphique = document.getElementById('onglet-console-graphique');
    [[ongletTexte, !graphique], [ongletGraphique, graphique]].forEach(([b, actif]) => {
        if (!b) return;
        b.classList.toggle('actif', actif);
        b.setAttribute('aria-selected', String(actif));
    });
    if (graphique) dessinerGraphique();
}
const ongletTexteConsole = document.getElementById('onglet-console-texte');
const ongletGraphiqueConsole = document.getElementById('onglet-console-graphique');
if (ongletTexteConsole) ongletTexteConsole.addEventListener('click', () => afficherVueConsole('texte'));
if (ongletGraphiqueConsole) ongletGraphiqueConsole.addEventListener('click', () => afficherVueConsole('graphique'));

// ---- Propre à la Galaxia : effacer, exports, redessin
document.getElementById('btn-graph-effacer').addEventListener('click', () => { debutGraphique = Date.now(); dessinerGraphique(); });
function telecharger(nom, blob) {
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nom;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
document.getElementById('btn-graph-image').addEventListener('click', () => canevasConsole.toBlob(b => telecharger('graphique.png', b)));
document.getElementById('btn-graph-csv').addEventListener('click', () => {
    const { series } = donneesGraphique();
    const lignes = ['serie;temps;valeur'];
    series.forEach(s => s.points.forEach(p => lignes.push([s.nom, String(p.t).replace('.', ','), String(p.v).replace('.', ',')].join(';'))));
    telecharger('graphique.csv', new Blob(['\ufeff' + lignes.join('\r\n')], { type: 'text/csv' }));
});
new ResizeObserver(() => dessinerGraphique()).observe(zoneGraphique);
window.EB_graphique = { planifier: planifierGraphique, dessiner: dessinerGraphique, extraireMesures };
})();
