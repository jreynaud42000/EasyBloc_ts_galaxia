// boite.js : boîte à outils (catégories et blocs proposés).
'use strict';

(function () {
  const C = window.EB_COULEURS;
  const nb = n => ({ shadow: { type: 'math_number', fields: { NUM: n } } });
  const txt = t => ({ shadow: { type: 'text', fields: { TEXT: t } } });
  const b = (type, inputs, fields) => ({ kind: 'block', type, ...(inputs ? { inputs } : {}), ...(fields ? { fields } : {}) });
  const lbl = text => ({ kind: 'label', text });
  const cat = (name, colour, contents, extra) => ({ kind: 'category', name, colour, contents, ...(extra || {}) });

  window.EB_BOITE = {
    kind: 'categoryToolbox',
    contents: [
      cat('Programme', C.programme, [b('g_au_demarrage'), b('g_toujours')]),
      cat('Affichage', C.affichage, [
        lbl('Écran'),
        b('g_afficher', { VALUE: txt('Bonjour !') }), b('g_effacer'),
        b('g_mode_ecran'), b('g_graph_point', { VALUE: nb(50) }), b('g_graph_echelle', { MIN: nb(0), MAX: nb(100) }),
        lbl('LED couleur'),
        b('g_led_couleur'), b('g_led_rvb', { R: nb(255), G: nb(0), B: nb(0) }), b('g_led_eteindre'), b('g_led_lire'),
      ]),
      cat('Boutons et touches', C.entrees, [
        lbl('Boutons A et B'),
        b('g_quand_bouton'), b('g_bouton_est'),
        lbl('Touches sensitives'),
        b('g_quand_touche'), b('g_touche_est'),
      ]),
      cat('Capteurs', C.capteurs, [
        b('g_acceleration'), b('g_quand_geste'), b('g_champ_magnetique'), b('g_cap'), b('g_lumiere'), b('g_temperature'),
      ]),
      cat('Son', C.son, [
        b('g_son_duree', { FREQ: { shadow: { type: 'g_note' } }, DUREE: nb(500) }),
        b('g_son', { FREQ: nb(440) }), b('g_son_arreter'), b('g_son_volume', { VOLUME: nb(50) }), b('g_note'),
      ]),
      cat('Radio', C.radio, [
        b('g_radio_envoyer', { VALUE: txt('bonjour') }), b('g_radio_recu'), b('g_radio_message'),
        b('g_radio_canal', { CANAL: nb(1) }), b('g_radio_lire_canal'),
      ]),
      cat('Broches', C.broches, [
        b('g_broche_ecrire', { ETAT: { shadow: { type: 'logic_boolean' } } }), b('g_broche_lire'),
        b('g_broche_analogique'), b('g_broche_pwm', { RAPPORT: nb(50) }),
      ]),
      cat('Temps', C.temps, [
        b('g_attendre', { TEMPS: nb(1) }), b('g_chrono_demarrer'), b('g_chrono_lire'),
      ]),
      { kind: 'sep' },
      cat('Logique', '#FCC419', [
        b('controls_if'), b('controls_if', null, null), b('logic_compare'), b('logic_operation'),
        b('logic_negate'), b('logic_boolean'),
      ]),
      cat('Boucles', '#FD7E14', [
        b('controls_repeat_ext', { TIMES: nb(10) }), b('controls_whileUntil'),
        b('controls_for', { FROM: nb(1), TO: nb(10), BY: nb(1) }), b('controls_forEach'), b('controls_flow_statements'),
      ]),
      cat('Maths', '#82C91E', [
        b('math_number'), b('math_arithmetic', { A: nb(1), B: nb(1) }), b('math_single', { NUM: nb(9) }),
        b('math_round', { NUM: nb(3.1) }), b('math_modulo', { DIVIDEND: nb(64), DIVISOR: nb(10) }),
        b('math_constrain', { VALUE: nb(50), LOW: nb(0), HIGH: nb(100) }),
        b('math_random_int', { FROM: nb(1), TO: nb(100) }), b('math_number_property', { NUMBER_TO_CHECK: nb(0) }),
      ]),
      cat('Texte', '#7048E8', [
        b('text'), b('text_join'), b('text_length', { VALUE: txt('abc') }), b('text_isEmpty', { VALUE: txt('') }),
        b('text_changeCase', { TEXT: txt('abc') }),
      ]),
      cat('Variables', '#E64980', [], { custom: 'VARIABLE' }),
      cat('Listes', '#A61E4D', [
        b('lists_create_with'), b('lists_repeat', { NUM: nb(5) }), b('lists_length'), b('lists_isEmpty'),
        b('lists_indexOf'), b('lists_getIndex'), b('lists_setIndex'),
      ]),
      cat('Fonctions', '#CC5DE8', [], { custom: 'PROCEDURE' }),
    ],
  };
  // controls_if en double : le second propose directement « sinon ».
  window.EB_BOITE.contents[9].contents[1] = { kind: 'block', type: 'controls_if', extraState: { hasElse: true } };
})();
