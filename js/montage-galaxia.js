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

  window.EB_LECTEURS_MONTAGE = {
    servo(g, cle) {
      const s = etat().servos[cle];
      if (!s) { D().allumerServo && D().allumerServo(g, { angle: 90, tourne: false }); return ''; }
      D().allumerServo && D().allumerServo(g, { angle: s.angle, tourne: s.continu, inverse: s.vitesse < 0,
        duree: s.continu ? (2 * 100 / Math.max(10, Math.abs(s.vitesse))).toFixed(2) + 's' : '2s' });
      return s.continu || s.vitesse ? 'vitesse ' + s.vitesse + ' %' : s.angle + '°';
    },
    led(g, cle) {
      const v = etat().broches[cle];
      D().allumerLed && D().allumerLed(g, v === 1 ? 1 : 0);
      return v === undefined ? '' : v === 1 ? 'allumée' : 'éteinte';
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
