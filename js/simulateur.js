// simulateur.js : exécute dans la page le programme des blocs (traduit en JavaScript
// par genererSimulation) sur une carte Galaxia dessinée.
// Les plages des capteurs simulés sont indicatives : elles n'ont pas été mesurées
// sur une vraie carte.
'use strict';

(function () {
  class Arret extends Error {}
  const $ = s => document.querySelector(s);
  const pause = ms => new Promise(r => setTimeout(r, ms));
  const borne = (v, a, b) => Math.max(a, Math.min(b, Number(v) || 0));

  // Écriture façon Python : True/False, entiers sans décimales, listes entre crochets.
  function texte(v) {
    if (v === true) return 'True';
    if (v === false) return 'False';
    if (v === null || v === undefined) return 'None';
    if (Array.isArray(v)) return '[' + v.map(x => typeof x === 'string' ? `'${x}'` : texte(x)).join(', ') + ']';
    if (typeof v === 'number') return Number.isInteger(v) ? String(v) : String(Math.round(v * 1e6) / 1e6);
    return String(v);
  }

  const etat = {
    led: [0, 0, 0], mode: 'console', lignes: [], points: [], echelle: [0, 100],
    boutons: { a: false, b: false }, boutonsVus: { a: false, b: false },
    touches: { n: false, s: false, e: false, w: false }, touchesVues: { n: false, s: false, e: false, w: false },
    capteurs: {}, broches: {}, entrees: {}, radio: [], chrono: 0,
    objets: [], neopixels: {}, appuis: { a: 0, b: 0 }, contacts: { n: 0, s: 0, e: 0, w: 0 }, geste: '', wifi: false, servos: {}, grove: {},
  };

  let enCours = false, arretDemande = false, gestionnaires = {}, dernierePause = 0;

  // Radio entre éditeurs (multi.html) : comme la version micro:bit, un BroadcastChannel relie les simulations ouvertes
  // dans le même navigateur. Un message arrive si l'autre simulation tourne et écoute le même canal. Rien ne sort du navigateur.
  const ID_RADIO = Math.random().toString(36).slice(2);
  let busRadio = null;
  try { busRadio = 'BroadcastChannel' in window ? new BroadcastChannel('galaxia-radio-v1') : null; } catch (e) { busRadio = null; }
  if (busRadio) busRadio.onmessage = ev => {
    const d = ev.data || {};
    if (d.id === ID_RADIO || !enCours || Number(d.canal) !== Number(S.canalRadio)) return;
    etat.radio.push(String(d.message));
    if (etat.radio.length > 50) etat.radio.shift();
    window.EB_console && window.EB_console(`[radio, canal ${d.canal}] reçu : ${d.message}\n`, 'sim');
  };
  let audio = null, oscillateur = null, gain = null, volume = 1;

  // ------------------------------------------------------------------ écran
  // Écran de la carte : 160 × 128 pixels, dessiné ici au double (320 × 256).
  const LARGEUR = 320, HAUTEUR = 256, ECHELLE = 2, POLICE = 18, MARGE = 8;
  function dessiner() {
    const cv = $('#sim-ecran'); if (!cv) return;
    const c = cv.getContext('2d');
    c.fillStyle = '#000'; c.fillRect(0, 0, LARGEUR, HAUTEUR);
    if (etat.mode === 'raw') {
      c.textBaseline = 'top'; c.font = (8 * ECHELLE) + 'px Consolas, monospace';
      for (const o of etat.objets) {
        c.fillStyle = o.couleur;
        if (o.type === 'rect') c.fillRect(o.x * ECHELLE, o.y * ECHELLE, o.l * ECHELLE, o.h * ECHELLE);
        else c.fillText(o.texte, o.x * ECHELLE, o.y * ECHELLE);
      }
      c.textBaseline = 'alphabetic';
      return;
    }
    if (etat.mode === 'plot') {
      const [min, max] = etat.echelle, pts = etat.points;
      c.strokeStyle = '#444'; c.lineWidth = 1;
      c.strokeRect(MARGE, MARGE, LARGEUR - 2 * MARGE, HAUTEUR - 2 * MARGE);
      c.fillStyle = '#aaa'; c.font = '11px monospace';
      c.fillText(texte(max), MARGE + 3, MARGE + 12); c.fillText(texte(min), MARGE + 3, HAUTEUR - MARGE - 4);
      if (pts.length > 1) {
        c.strokeStyle = '#4dabf7'; c.lineWidth = 2; c.beginPath();
        const pas = (LARGEUR - 2 * MARGE) / 59;
        pts.forEach((p, i) => {
          const y = HAUTEUR - MARGE - (borne(p, min, max) - min) / ((max - min) || 1) * (HAUTEUR - 2 * MARGE);
          i ? c.lineTo(MARGE + i * pas, y) : c.moveTo(MARGE, y);
        });
        c.stroke();
      }
      return;
    }
    c.fillStyle = '#fff'; c.font = POLICE + 'px Consolas, monospace';
    const parLigne = Math.floor((LARGEUR - 2 * MARGE) / (POLICE * 0.55));
    const visibles = [];
    for (const l of etat.lignes) for (let i = 0; i < Math.max(1, l.length); i += parLigne) visibles.push(l.slice(i, i + parLigne));
    const max = Math.floor((HAUTEUR - 2 * MARGE) / (POLICE + 3));
    visibles.slice(-max).forEach((l, i) => c.fillText(l, MARGE, MARGE + POLICE + i * (POLICE + 3)));
  }

  function majLed() {
    const el = $('#sim-led'); if (!el) return;
    const [r, g, b] = etat.led, allume = r + g + b > 0;
    // LED dessinée en SVG : couleur par fill, halo par drop-shadow.
    el.style.fill = allume ? `rgb(${r},${g},${b})` : '';
    el.style.filter = allume ? `drop-shadow(0 0 6px rgba(${r},${g},${b},.9))` : '';
    el.classList.toggle('allumee', allume);
  }

  function majBroches() {
    const zone = $('#sim-broches'); if (!zone) return;
    const noms = Object.keys({ ...etat.broches, ...etat.entrees }).sort((a, b) => a.slice(1) - b.slice(1));
    zone.innerHTML = noms.length ? '' : '<span class="sim-vide">Aucune broche utilisée</span>';
    for (const n of noms) {
      const bt = document.createElement('button');
      bt.type = 'button'; bt.className = 'sim-broche';
      const sortie = n in etat.broches;
      bt.textContent = sortie ? `${n} : ${etat.broches[n]}` : `${n} ← ${etat.entrees[n] || 0}`;
      bt.title = sortie ? 'Sortie écrite par le programme' : 'Entrée : cliquer pour basculer entre 0 et 1';
      if (!sortie) bt.onclick = () => { etat.entrees[n] = etat.entrees[n] ? 0 : 1; majBroches(); };
      zone.appendChild(bt);
    }
    for (const [cle, v] of Object.entries(etat.grove)) {
      const r = resumeGrove(cle, v); if (!r) continue;
      const el = document.createElement('span'); el.className = 'sim-broche sim-grove'; el.textContent = r;
      el.title = 'Module Grove simulé'; zone.appendChild(el);
    }
  }

  // Texte court de l'état d'un module Grove (panneau du simulateur et étiquette du montage).
  const NOMS_GROVE = { d4: 'afficheur 4 digits', mp3: 'lecteur MP3', oled: 'écran OLED', lcd: 'écran LCD', lcdrgb: 'écran LCD RGB',
                       barre: 'barre de LED', moteurs: 'moteurs' };
  function resumeGrove(cle, v) {
    const nom = NOMS_GROVE[cle] || cle;
    if (cle === 'd4') return nom + ' : ' + v.codes.map(c => SEGMENTS_INV[c] ?? (c ? '?' : ' ')).join('').replace(/^(..)/, v.points ? '$1:' : '$1');
    if (cle === 'mp3') return nom + ' : ' + v;
    if (cle === 'oled' || cle === 'lcd' || cle === 'lcdrgb') return nom + ' : ' + (v.allume === false ? '(éteint)' : v.lignes.map(l => l.trimEnd()).filter(Boolean).join(' / ') || '(vide)');
    if (cle === 'barre') return nom + ' : ' + v.filter(Boolean).length + ' / 10';
    if (cle === 'moteurs') return Object.entries(v).map(([c, m]) => 'moteur ' + c + ' : ' + m).join(' · ');
    return '';
  }
  const SEGMENTS = [0x3f, 0x06, 0x5b, 0x4f, 0x66, 0x6d, 0x7d, 0x07, 0x7f, 0x6f];
  const SEGMENTS_INV = Object.fromEntries(SEGMENTS.map((c, i) => [c, String(i)]).concat([[0x40, '-'], [0, ' ']]));

  function majNeopixels() {
    const zone = $('#sim-neopixels'); if (!zone) return;
    zone.innerHTML = '';
    for (const [p, leds] of Object.entries(etat.neopixels)) {
      const ligne = document.createElement('div'); ligne.className = 'sim-ruban';
      ligne.innerHTML = `<span>${p}</span>` + leds.map(c => `<i style="background:${c};box-shadow:0 0 6px ${c === '#000000' ? 'transparent' : c}"></i>`).join('');
      zone.appendChild(ligne);
    }
  }

  function lireCapteurs() {
    document.querySelectorAll('[data-capteur]').forEach(el => {
      etat.capteurs[el.dataset.capteur] = Number(el.value);
      const sortie = document.querySelector(`[data-sortie="${el.dataset.capteur}"]`);
      if (sortie) sortie.textContent = el.value;
    });
  }

  // ------------------------------------------------------------------ son
  function son(f) {
    f = Number(f) || 0;
    if (f <= 0) { if (oscillateur) { oscillateur.stop(); oscillateur = null; } majSon(0); return; }
    try {
      audio = audio || new AudioContext();
      if (!oscillateur) {
        gain = audio.createGain(); gain.connect(audio.destination);
        oscillateur = audio.createOscillator(); oscillateur.type = 'square';
        oscillateur.connect(gain); oscillateur.start();
      }
      gain.gain.value = 0.08 * volume;
      oscillateur.frequency.value = f;
    } catch (e) { /* audio indisponible : on garde l'indication visuelle */ }
    majSon(f);
  }
  function majSon(f) { const el = $('#sim-son'); if (el) el.textContent = f ? `♪ ${Math.round(f)} Hz` : ''; }

  // ------------------------------------------------------------------ API vue par le programme
  function verifier() { if (arretDemande) throw new Arret(); }

  const S = {
    async boucle() {
      verifier();
      if (performance.now() - dernierePause > 15) { dernierePause = performance.now(); await pause(0); verifier(); }
    },
    async attendre(ms) {
      verifier();
      const fin = performance.now() + Math.max(0, Number(ms) || 0);
      while (performance.now() < fin) { await pause(Math.min(50, fin - performance.now())); verifier(); }
      dernierePause = performance.now();
    },
    afficher(v) {
      const t = texte(v);
      t.split('\n').forEach(l => etat.lignes.push(l));
      if (etat.lignes.length > 200) etat.lignes.splice(0, etat.lignes.length - 200);
      if (etat.mode === 'console') dessiner();
      window.EB_console && window.EB_console(t + '\n', 'sim');
    },
    effacer() { etat.lignes = []; etat.objets = []; dessiner(); },
    mode(m) { etat.mode = m; dessiner(); },
    point(v) { etat.points.push(Number(v) || 0); if (etat.points.length > 60) etat.points.shift(); if (etat.mode === 'plot') dessiner(); },
    echelle(a, b) { etat.echelle = [Number(a) || 0, Number(b) || 0]; dessiner(); },
    led(r, g, b) { etat.led = [r, g, b].map(x => Math.round(borne(x, 0, 255))); majLed(); },
    ledLire(c) { return etat.led[{ red: 0, green: 1, blue: 2 }[c]]; },
    bouton(id, et) {
      if (et === 'is_') return etat.boutons[id];
      const vu = etat.boutonsVus[id]; etat.boutonsVus[id] = false; return vu;
    },
    touche(id, et) {
      if (et === 'is_') return etat.touches[id];
      const vu = etat.touchesVues[id]; etat.touchesVues[id] = false; return vu;
    },
    brocheEcrire(p, v) { etat.broches[p] = v ? 1 : 0; majBroches(); },
    brocheLire(p) { if (!(p in etat.entrees)) { etat.entrees[p] = 0; majBroches(); } return etat.entrees[p]; },
    brocheAnalogique(p) { return etat.capteurs.analogique || 0; },
    mli(p, r) { etat.broches[p] = Math.round(borne(r, 0, 100)) + ' %'; majBroches(); },
    capteur(nom) { return etat.capteurs[nom] || 0; },
    son,
    async sonDuree(f, d) { son(f); try { await S.attendre(d); } finally { son(0); } },
    volume(v) { volume = borne(v, 0, 100) / 100; if (gain) gain.gain.value = 0.08 * volume; },
    messageRadio: '', canalRadio: 1,
    radioEnvoyer(v) {
      window.EB_console && window.EB_console(`[radio, canal ${S.canalRadio}] envoyé : ${texte(v)}\n`, 'sim');
      if (busRadio) busRadio.postMessage({ id: ID_RADIO, canal: S.canalRadio, message: texte(v) });
    },
    radioRecevoir() {
      if (!etat.radio.length) return false;
      S.messageRadio = etat.radio.shift(); return true;
    },
    radioCanal(n) { S.canalRadio = Math.round(Number(n) || 0); },
    chronoZero() { etat.chrono = performance.now(); },
    chrono(u) { const ms = Math.round(performance.now() - etat.chrono); return u === 'ms' ? ms : ms / 1000; },
    texte,
    afficherInfo(t) { window.EB_console && window.EB_console(t + '\n', 'sim'); },
    ecranTexte(t, x, y, couleur) { etat.mode = 'raw'; etat.objets.push({ type: 'texte', texte: t, x: +x || 0, y: +y || 0, couleur }); limiterObjets(); dessiner(); },
    ecranRect(x, y, l, h, couleur) { etat.mode = 'raw'; etat.objets.push({ type: 'rect', x: +x || 0, y: +y || 0, l: +l || 0, h: +h || 0, couleur }); limiterObjets(); dessiner(); },
    ledComposante(c, v) { etat.led[{ red: 0, green: 1, blue: 2 }[c]] = Math.round(borne(v, 0, 255)); majLed(); },
    appuis(id) { const n = etat.appuis[id]; etat.appuis[id] = 0; return n; },
    contacts(id) { const n = etat.contacts[id]; etat.contacts[id] = 0; return n; },
    gesteActuel() { return etat.geste; },
    inclinaison(axe) {
      const x = S.capteur('acc_x'), y = S.capteur('acc_y'), z = S.capteur('acc_z');
      const r = axe === 'pitch' ? Math.atan2(y, -z) : Math.atan2(x, Math.sqrt(y * y + z * z));
      return r * 180 / Math.PI;
    },
    mliArreter(p) { delete etat.broches[p]; majBroches(); },
    servo(p, a) {
      a = Math.round(borne(a, 0, 180));
      etat.servos[p] = { angle: a, continu: false, vitesse: 0 };
      etat.broches[p] = 'servo ' + a + '°'; majBroches();
    },
    servoContinu(p, v) {
      v = Math.round(borne(v, -100, 100));
      etat.servos[p] = { angle: 90, continu: v !== 0, vitesse: v };
      etat.broches[p] = 'servo ' + v + ' %'; majBroches();
    },
    async buzzer(p, f, d) {
      etat.broches[p] = 'buzzer ' + Math.round(f) + ' Hz'; majBroches(); son(f);
      try { await S.attendre(d); } finally { son(0); etat.broches[p] = 0; majBroches(); }
    },
    npDefinir(p, n) { etat.neopixels[p] = new Array(Math.max(0, Math.min(300, Math.round(n) || 0))).fill('#000000'); majNeopixels(); },
    npLed(p, i, c) {
      const r = etat.neopixels[p]; if (!r) throw new Error(`ruban Neopixel sur ${p} non défini`);
      i = Math.round(i); if (i < 0 || i >= r.length) throw new Error(`LED n° ${i} hors du ruban (0 à ${r.length - 1})`);
      r[i] = c; majNeopixels();
    },
    npTout(p, c) { const r = etat.neopixels[p]; if (!r) throw new Error(`ruban Neopixel sur ${p} non défini`); r.fill(c); majNeopixels(); },
    wifiConnecte: false,
    async wifiConnecter(ssid) { S.afficherInfo(`[Wi-Fi simulé] connexion à « ${ssid} »…`); await S.attendre(500); S.wifiConnecte = true; S.afficherInfo('[Wi-Fi simulé] connecté, adresse 192.168.1.42'); },
    wifiIp() { return S.wifiConnecte ? '192.168.1.42' : '0.0.0.0'; },
    async httpGet(url) { S.afficherInfo(`[Wi-Fi simulé] requête vers ${url} : non envoyée en simulation`); await S.attendre(200); return '(page simulée)'; },
    // ---- Grove (grove.js) : ruban RGB (P1 et 16 LED par defaut, comme la micro:bit), joystick, buzzer, unites
    rvbHex(r, g, b) { return '#' + [r, g, b].map(x => Math.round(borne(x, 0, 255)).toString(16).padStart(2, '0')).join(''); },
    rubanGrove: { broche: 'P1', lum: 100 },
    rubanDefinir(p, n) { S.rubanGrove.broche = p; S.npDefinir(p, n); },
    rubanPret() { const r = S.rubanGrove; if (!etat.neopixels[r.broche]) S.npDefinir(r.broche, 16); return r.broche; },
    attenuer(c) {
      const f = S.rubanGrove.lum / 100, n = parseInt(c.slice(1), 16);
      return S.rvbHex(((n >> 16) & 255) * f, ((n >> 8) & 255) * f, (n & 255) * f);
    },
    rubanTout(c) { S.npTout(S.rubanPret(), S.attenuer(c)); },
    rubanLed(i, c) { S.npLed(S.rubanPret(), i, S.attenuer(c)); },
    rubanLuminosite(v) { S.rubanGrove.lum = borne(v, 0, 100); },
    joystick(p) { return Math.round(S.capteur(['P14', 'P15', 'P16', 'P6', 'P20'].includes(p) ? 'joy_y' : 'joy_x')); },   // axe Y sur le 2e signal du port
    joystickVers(d) {
      const x = S.capteur('joy_x'), y = S.capteur('joy_y');
      return d === 'gauche' ? x < 350 : d === 'droite' ? x > 700 : d === 'bas' ? y < 350 : d === 'haut' ? y > 700
        : (x >= 350 && x <= 700 && y >= 350 && y <= 700);
    },
    unite(v, u, angleMax) { return u === 'angle' ? Math.round(v * angleMax / 1023) : u === 'pourcent' ? Math.round(v * 100 / 1023) : Math.round(v); },
    buzzerGrove(p, on) { etat.broches[p] = on ? 'buzzer 2300 Hz' : 0; son(on ? 2300 : 0); majBroches(); },
    fronts: {},
    front(p) { const v = S.brocheLire(p) === 1, avant = !!S.fronts[p]; S.fronts[p] = v; return v && !avant; },
    // ---- Grove, lots 2 et 3 : écrans, afficheurs, modules I2C et série (état dans etat.grove)
    texte,
    d4(action, a, b) {
      const d = etat.grove.d4 = etat.grove.d4 || { codes: [0, 0, 0, 0], points: false, lum: 7 };
      if (action === 'effacer') d.codes = [0, 0, 0, 0];
      else if (action === 'points') d.points = !!a;
      else if (action === 'luminosite') d.lum = borne(Math.round(a), 0, 7);
      else if (action === 'chiffre') { const v = Math.trunc(Number(a) || 0); d.codes[borne(Math.trunc(b), 0, 3)] = v >= 0 && v <= 9 ? SEGMENTS[v] : 0; }
      else if (action === 'nombre') {
        let v = Math.trunc(Number(a) || 0); const neg = v < 0; v = Math.abs(v) % 10000;
        for (let i = 3; i >= 0; i--) { d.codes[i] = SEGMENTS[v % 10]; v = Math.floor(v / 10); }
        if (neg) d.codes[0] = 0x40;
      }
      majBroches();
    },
    mp3(t) { etat.grove.mp3 = t; majBroches(); },
    ecran(nom, action, a, b, c) {
      const [col, lig] = nom === 'oled' ? [21, 8] : [16, 2];
      const e = etat.grove[nom] = etat.grove[nom] || { lignes: new Array(lig).fill(''), allume: true, retro: true, rgb: [255, 255, 255] };
      if (action === 'effacer') e.lignes = new Array(lig).fill('');
      else if (action === 'allume') e.allume = !!a;
      else if (action === 'retro') e.retro = !!a;
      else if (action === 'fond') e.rgb = [a, b, c].map(x => Math.round(borne(x, 0, 255)));
      else if (action === 'texte') {
        const y = Math.trunc(Number(c) || 0), x = Math.max(0, Math.trunc(Number(b) || 0));
        if (y >= 0 && y < lig) {
          const l = e.lignes[y].padEnd(col, ' ');
          e.lignes[y] = (l.slice(0, x) + String(a) + l.slice(x + String(a).length)).slice(0, col);
        }
      }
      majBroches();
    },
    barre(action, a, on) {
      const b = etat.grove.barre = etat.grove.barre || new Array(10).fill(false);
      if (action === 'niveau') { const n = borne(Math.round(a), 0, 10); for (let i = 0; i < 10; i++) b[i] = i < n; }
      else { const i = Math.trunc(Number(a) || 0) - 1; if (i >= 0 && i < 10) b[i] = !!on; }
      majBroches();
    },
    capteurGrove(nom, defaut) { return nom in etat.capteurs ? Number(etat.capteurs[nom]) : defaut; },
    rtcDecalage: 0,
    rtcRegler(an, mois, jour, h, m, s) { S.rtcDecalage = new Date(an, mois - 1, jour, h, m, s).getTime() - Date.now(); },
    rtc(champ) {
      const d = new Date(Date.now() + S.rtcDecalage), z = n => String(n).padStart(2, '0');
      if (champ === 'texte') return `${z(d.getDate())}/${z(d.getMonth() + 1)}/${d.getFullYear()} ${z(d.getHours())}:${z(d.getMinutes())}:${z(d.getSeconds())}`;
      return { heure: d.getHours(), minute: d.getMinutes(), seconde: d.getSeconds(), jour: d.getDate(), mois: d.getMonth() + 1, annee: d.getFullYear() }[champ];
    },
    gesteGrove() { return ''; },
    couleurGrove(canal) {
      const [r, g, b] = etat.led;   // capteur posé devant la LED de la carte : il en voit la couleur
      return Math.round({ rouge: r, vert: g, bleu: b, blanc: (r + g + b) / 3 }[canal] * 257);
    },
    moteurGrove(canal, v, action) {
      const m = etat.grove.moteurs = etat.grove.moteurs || {};
      m[canal] = action === 'frein' ? 'freiné' : action === 'arret' ? 'arrêté' : action ? (m[canal] || 'arrêté') : 'vitesse ' + Math.round(borne(v, -100, 100)) + ' %';
      majBroches();
    },
    sur(evt, f) { (gestionnaires[evt] = gestionnaires[evt] || []).push({ f, actif: false }); },
  };

  function limiterObjets() { if (etat.objets.length > 400) etat.objets.splice(0, etat.objets.length - 400); }

  function declencher(evt) {
    if (evt.startsWith('geste_')) {
      etat.geste = evt.slice(6);
      clearTimeout(declencher.minuterie);
      declencher.minuterie = setTimeout(() => { etat.geste = ''; }, 1000);
    }
    if (!enCours) return;
    for (const h of gestionnaires[evt] || []) {
      if (h.actif) continue;      // comme sur la carte : pas de deuxième exécution simultanée
      h.actif = true;
      h.f().catch(signalerErreur).finally(() => { h.actif = false; });
    }
  }

  function signalerErreur(e) {
    if (e instanceof Arret) return;
    window.EB_console && window.EB_console('Erreur dans la simulation : ' + e.message + '\n', 'erreur');
    arreter();
  }

  function reinitialiser() {
    son(0);
    Object.assign(etat, { led: [0, 0, 0], mode: 'console', lignes: [], points: [], echelle: [0, 100], broches: {}, entrees: {}, radio: [],
      objets: [], neopixels: {}, appuis: { a: 0, b: 0 }, contacts: { n: 0, s: 0, e: 0, w: 0 }, geste: '', servos: {}, grove: {} });
    S.reseauReinitialiser && S.reseauReinitialiser(); S.wifiConnecte = false; S.rubanGrove = { broche: 'P1', lum: 100 }; S.fronts = {}; S.rtcDecalage = 0;
    etat.boutonsVus = { a: false, b: false }; etat.touchesVues = { n: false, s: false, e: false, w: false };
    S.messageRadio = ''; S.canalRadio = 1; volume = 1; etat.chrono = performance.now();
    gestionnaires = {};
    majLed(); majBroches(); majNeopixels(); dessiner();
  }

  async function lancer(code) {
    if (enCours) await arreter();
    reinitialiser(); lireCapteurs();
    arretDemande = false; enCours = true; majBoutons();
    let fn;
    try {
      const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
      fn = new AsyncFunction('S', code);
    } catch (e) { signalerErreur(e); return; }
    try { await fn(S); }
    catch (e) { signalerErreur(e); return; }
    // Programme principal fini : les événements restent actifs tant qu'on n'arrête pas.
    if (!Object.keys(gestionnaires).length && !arretDemande) { enCours = false; majBoutons(); }
  }

  async function arreter() {
    arretDemande = true; son(0);
    await pause(60);
    enCours = false; majBoutons();
  }

  function majBoutons() {
    document.body.classList.toggle('simulation-en-cours', enCours);
    const st = $('#sim-etat'); if (st) st.textContent = enCours ? 'Simulation en cours' : 'Simulation arrêtée';
  }

  // ------------------------------------------------------------------ liaison avec la page
  function appui(el, table, vues, prefixe) {
    const id = el.dataset[prefixe === 'bouton' ? 'bouton' : 'touche'];
    const bas = e => { e.preventDefault(); if (table[id]) return; table[id] = true; vues[id] = true;
      (prefixe === 'bouton' ? etat.appuis : etat.contacts)[id]++; el.classList.add('appuye'); declencher(prefixe + '_' + id); };
    const haut = () => { table[id] = false; el.classList.remove('appuye'); };
    el.addEventListener('pointerdown', bas);
    el.addEventListener('pointerup', haut);
    el.addEventListener('pointerleave', haut);
    el.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') bas(e); });
    el.addEventListener('keyup', haut);
  }

  function initialiser() {
    document.querySelectorAll('[data-bouton]').forEach(el => appui(el, etat.boutons, etat.boutonsVus, 'bouton'));
    document.querySelectorAll('[data-touche]').forEach(el => appui(el, etat.touches, etat.touchesVues, 'touche'));
    document.querySelectorAll('[data-capteur]').forEach(el => el.addEventListener('input', lireCapteurs));
    lireCapteurs();
    const geste = $('#sim-geste-btn');
    if (geste) geste.onclick = () => declencher('geste_' + $('#sim-geste').value);
    const radio = $('#sim-radio-btn');
    if (radio) radio.onclick = () => {
      const t = $('#sim-radio-texte').value;
      etat.radio.push(t);
      window.EB_console && window.EB_console(`[radio] message simulé en attente : ${t}\n`, 'sim');
    };
    reinitialiser(); majBoutons();
  }

  window.EB_simulateur = { lancer, arreter, initialiser, enCours: () => enCours, geste: g => declencher('geste_' + g),
    etat: () => etat, majBroches: () => majBroches(), resumeGrove, rtc: c => S.rtc(c), S };
})();
