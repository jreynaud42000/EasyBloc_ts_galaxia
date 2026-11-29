// montage-galaxia.js : état des modules du montage (js/montage.js) lu dans le simulateur Galaxia.
// La version micro:bit lit son tableau « Périphériques » ; ici, chaque lecteur interroge window.EB_simulateur.etat()
// (broches écrites, servomoteurs, rubans Neopixel, curseurs des capteurs) et anime le dessin du module avec les
// fonctions de modules-dessins.js (window.EB_dessinsMontage). Un lecteur renvoie le texte écrit sous le module.
'use strict';

(function () {
  const etat = () => (window.EB_simulateur && window.EB_simulateur.etat()) || { broches: {}, entrees: {}, capteurs: {}, servos: {}, neopixels: {} };
  const D = () => window.EB_dessinsMontage || {};
  const actif = () => window.EB_simulateur && window.EB_simulateur.enCours();
  const capteur = nom => Number(etat().capteurs[nom] || 0);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const oled = {};

  window.EB_LECTEURS_MONTAGE = {
    servo(g, cle) {
      const s = etat().servos[cle];
      if (!s) { D().allumerServo && D().allumerServo(g, { angle: 90, tourne: false }); return ''; }
      D().allumerServo && D().allumerServo(g, { angle: s.angle, tourne: s.continu, inverse: s.vitesse < 0,
        duree: s.continu ? (2 * 100 / Math.max(10, Math.abs(s.vitesse))).toFixed(2) + 's' : '2s' });
      return s.continu || s.vitesse ? 'vitesse ' + s.vitesse + ' %' : s.angle + '°';
    },
    led(g, cle) {
      // 1 / 0 (tout ou rien) ou « 40 % » (luminosité réglée par MLI, LED Grove)
      const v = etat().broches[cle], pct = typeof v === 'string' ? parseFloat(v) : NaN;
      const eclat = v === 1 ? 1 : Number.isFinite(pct) ? pct / 100 : 0;
      D().allumerLed && D().allumerLed(g, eclat);
      return v === undefined ? '' : Number.isFinite(pct) ? 'luminosité ' + Math.round(pct) + ' %' : v === 1 ? 'allumée' : 'éteinte';
    },
    joystick() {
      const c = etat().capteurs;
      return 'X ' + Math.round(c.joy_x || 0) + ' · Y ' + Math.round(c.joy_y || 0);
    },
    relais(g, cle) {
      const v = etat().broches[cle];
      D().allumerRelais && D().allumerRelais(g, v === 1);
      return v === undefined ? '' : v === 1 ? 'fermé (marche)' : 'ouvert (arrêt)';
    },
    buzzer(g, cle) {
      const v = String(etat().broches[cle] || '');
      const sonne = v.startsWith('buzzer') && !/ 0 Hz/.test(v);
      const onde = g.querySelector('.mv-onde'); if (onde) onde.classList.toggle('actif', sonne);
      return v ? (sonne ? 'sonne' : 'silencieux') : '';
    },
    ruban(g, cle) {
      const leds = etat().neopixels[cle] || [];
      const couleurs = leds.map(c => (c && c !== '#000000' ? c : ''));
      if (D().allumerRuban && g.querySelector('.mv-ruban-led')) D().allumerRuban(g, couleurs);
      const allumees = couleurs.filter(Boolean).length;
      return leds.length ? allumees + ' LED allumée' + (allumees > 1 ? 's' : '') + ' sur ' + leds.length : '';
    },
    bouton(g, cle) {
      const appui = etat().entrees[cle] === 1;
      D().allumerBouton && D().allumerBouton(g, appui);
      return appui ? 'appuyé' : 'relâché';
    },
    pir(g, cle) {
      const detecte = etat().entrees[cle] === 1;
      D().allumerPir && D().allumerPir(g, detecte);
      return detecte ? 'mouvement détecté' : 'aucun mouvement';
    },
    pot() { return 'valeur ' + Math.round(capteur('analogique')) + ' / 4095'; },
    lumiere() { return 'valeur ' + Math.round(capteur('analogique')) + ' / 4095'; },
    ultrason() { return Math.round(capteur('distance')) + ' cm'; },
    th() { return Math.round(capteur('temperature')) + ' °C · ' + Math.round(capteur('humidite')) + ' %'; },
    // ---- Grove, lots 2 et 3 : écrans, afficheurs et modules I2C / série (etat().grove, simulateur.js)
    '4d'(g) {
      const d = etat().grove && etat().grove.d4;
      if (D().allumerQuatreDigits && g.querySelector('.mv-seg')) D().allumerQuatreDigits(g, d ? d.codes : [0, 0, 0, 0], !!(d && d.points), d ? 0.4 + 0.6 * d.lum / 7 : 1);
      return '';
    },
    mp3() { return (etat().grove || {}).mp3 || ''; },
    barre(g) {
      const b = (etat().grove || {}).barre || [];
      if (D().allumerBarreLed && g.querySelector('.mv-segment')) D().allumerBarreLed(g, b);
      return b.length ? 'niveau ' + b.filter(Boolean).length + ' / 10' : '';
    },
    lcd(g, cle, nom = 'lcd') {
      const e = (etat().grove || {})[nom];
      const lignes = e ? e.lignes : ['', ''], allume = !e || e.allume !== false;
      if (g.querySelector('.mv-lcd-vitre') && D().allumerLcdRgb) {
        D().allumerLcdRgb(g, nom === 'lcdrgb' ? (e && e.retro ? e.rgb : null) : [70, 130, 255], lignes, allume);
        return '';
      }
      $$('.mv-lcd', g).forEach(t => { t.textContent = allume ? (lignes[Number(t.dataset.l)] || '') : ''; });
      return '';
    },
    lcdrgb(g, cle) { return window.EB_LECTEURS_MONTAGE.lcd(g, cle, 'lcdrgb'); },
    oled(g) {
      const e = (etat().grove || {}).oled, image = g.querySelector('.mv-oled');
      if (!image) return e ? window.EB_simulateur.resumeGrove('oled', e).replace(/^[^:]*: /, '') : '';
      const toile = oled.toile || (oled.toile = Object.assign(document.createElement('canvas'), { width: 128, height: 64 }));
      const c = toile.getContext('2d');
      c.fillStyle = '#000'; c.fillRect(0, 0, 128, 64);
      if (e && e.allume !== false) {
        c.fillStyle = '#9fd8ff'; c.font = '8px monospace'; c.textBaseline = 'top';
        e.lignes.forEach((l, i) => [...l].forEach((ch, j) => c.fillText(ch, j * 6, i * 8)));
      }
      const url = toile.toDataURL();
      if (image.getAttribute('href') !== url) image.setAttribute('href', url);
      return '';
    },
    servo16(g) {
      const servos = etat().servos, textes = [];
      $$('.mv-servo16', g).forEach(sg => {
        const s = servos['S' + sg.dataset.voie];
        if (D().allumerServo) D().allumerServo(sg, s ? { angle: s.angle, tourne: s.continu, inverse: s.vitesse < 0 } : { angle: 90, tourne: false });
        if (s) textes.push('S' + sg.dataset.voie + ' : ' + (s.continu ? s.vitesse + ' %' : s.angle + '°'));
      });
      return textes.join(' · ');
    },
    pilote() { const m = (etat().grove || {}).moteurs; return m ? window.EB_simulateur.resumeGrove('moteurs', m) : ''; },
    pression() { return Math.round('pression' in etat().capteurs ? capteur('pression') : 1013) + ' hPa'; },
    cov() { return Math.round(capteur('cov')) + ' ppb'; },
    co2() { return Math.round('co2' in etat().capteurs ? capteur('co2') : 420) + ' ppm'; },
    rtc() { return actif() ? window.EB_simulateur.rtc('texte') : ''; },
    couleur(g) {
      const c = '#' + (etat().led || [0, 0, 0]).map(x => x.toString(16).padStart(2, '0')).join('');
      const cadre = g.querySelector('.mv-couleur'); if (cadre) cadre.setAttribute('stroke', c);
      return 'voit ' + c.toUpperCase();
    },
    gestes(g) { if (D().allumerGestes) D().allumerGestes(g, false); return 'aucun geste'; },
  };

  // Appui sur un module du montage : bouton maintenu tant qu'on appuie, détecteur de mouvement qui bascule.
  window.EB_appuiMontage = (g, enfonce) => {
    const cle = g.dataset.cle, v = g.dataset.vivant;
    if (!cle || (v !== 'bouton' && v !== 'pir')) return false;
    const e = etat();
    if (v === 'bouton') e.entrees[cle] = enfonce ? 1 : 0;
    else if (enfonce) e.entrees[cle] = e.entrees[cle] ? 0 : 1;
    window.EB_simulateur.majBroches();
    return true;
  };

  // Le montage se redessine sur ses propres événements ; pendant la simulation, on rafraîchit l'état des modules.
  setInterval(() => {
    if (!actif()) return;
    document.querySelectorAll('#montage-svg-bas .montage-module[data-vivant]').forEach(g => {
      const lire = window.EB_LECTEURS_MONTAGE[g.dataset.vivant];
      if (!lire) return;
      let texte = '';
      try { texte = lire(g, g.dataset.cle) || ''; } catch (e) { texte = ''; }
      const t = g.querySelector('.montage-valeur');
      if (t && t.textContent !== texte) t.textContent = texte;
    });
  }, 150);
})();
