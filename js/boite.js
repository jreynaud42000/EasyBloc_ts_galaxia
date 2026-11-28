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
        b('g_afficher', { VALUE: txt('Bonjour !') }), b('g_afficher_texte_valeur', { TEXTE: txt('valeur :'), VALEUR: nb(0) }), b('g_effacer'),
        b('g_mode_ecran'), b('g_graph_point', { VALUE: nb(50) }), b('g_graph_echelle', { MIN: nb(0), MAX: nb(100) }),
        lbl('Dessin (160 × 128 pixels)'),
        b('g_ecran_texte_xy', { TEXTE: txt('Galaxia'), X: nb(10), Y: nb(10) }), b('g_ecran_rectangle', { X: nb(10), Y: nb(30), L: nb(60), H: nb(20) }),
        lbl('LED couleur'),
        b('g_led_couleur'), b('g_led_rvb', { R: nb(255), G: nb(0), B: nb(0) }), b('g_led_composante', { VALEUR: nb(255) }), b('g_led_eteindre'), b('g_led_lire'),
      ]),
      cat('Boutons et touches', C.entrees, [
        lbl('Boutons A et B'),
        b('g_quand_bouton'), b('g_bouton_est'), b('g_nb_appuis'),
        lbl('Touches sensitives'),
        b('g_quand_touche'), b('g_touche_est'), b('g_nb_touches'),
      ]),
      cat('Capteurs', C.capteurs, [
        b('g_acceleration'), b('g_inclinaison'), b('g_quand_geste'), b('g_geste_est'),
        b('g_champ_magnetique'), b('g_cap'), b('g_boussole_calibrer'), b('g_lumiere'), b('g_temperature'),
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
        b('g_broche_analogique'), b('g_tension'), b('g_broche_pwm', { RAPPORT: nb(50) }), b('g_mli_arreter'),
      ]),
      cat('Temps', C.temps, [
        b('g_attendre', { TEMPS: nb(1) }), b('g_attendre_jusqua'), b('g_chrono_demarrer'), b('g_chrono_lire'),
      ]),
      cat('Modules', C.modules, [
        lbl('Moteurs et son'),
        b('g_servo', { ANGLE: nb(90) }), b('g_servo_continu', { VITESSE: nb(50) }),
        b('g_buzzer', { FREQ: { shadow: { type: 'g_note' } }, DUREE: nb(500) }),
        lbl('Ruban de LED Neopixel'),
        b('g_np_definir', { N: nb(8) }), b('g_np_led', { INDEX: nb(0) }), b('g_np_tout'), b('g_np_eteindre'),
        lbl('Capteurs'),
        b('g_ultrason'), b('g_dht'), b('g_module_numerique'), b('g_module_analogique'),
        lbl('Sorties'),
        b('g_module_sortie', { ETAT: { shadow: { type: 'logic_boolean' } } }),
      ]),
      cat('Réseau', C.reseau, [
        b('g_wifi_connecter', { SSID: txt('nom du réseau'), MDP: txt('mot de passe') }), b('g_wifi_connecte'), b('g_wifi_ip'),
        b('g_http_get', { URL: txt('http://example.com') }),
      ]),
      { kind: 'sep' },
      cat('Logique', '#FCC419', [
        b('controls_if'), b('controls_if', null, null), b('logic_compare'), b('logic_operation'),
        b('logic_negate'), b('logic_boolean'), b('logic_ternary'),
      ]),
      cat('Boucles', '#FD7E14', [
        b('controls_repeat_ext', { TIMES: nb(10) }), b('controls_whileUntil'),
        b('controls_for', { FROM: nb(1), TO: nb(10), BY: nb(1) }), b('controls_forEach'), b('controls_flow_statements'),
      ]),
      cat('Maths', '#82C91E', [
        b('math_number'), b('math_arithmetic', { A: nb(1), B: nb(1) }), b('math_single', { NUM: nb(9) }),
        b('math_round', { NUM: nb(3.1) }), b('math_modulo', { DIVIDEND: nb(64), DIVISOR: nb(10) }),
        b('math_constrain', { VALUE: nb(50), LOW: nb(0), HIGH: nb(100) }),
        b('math_random_int', { FROM: nb(1), TO: nb(100) }), b('math_random_float'), b('math_number_property', { NUMBER_TO_CHECK: nb(0) }),
        b('math_trig', { NUM: nb(45) }), b('math_constant'),
        b('g_map', { VALEUR: nb(512), A: nb(0), B: nb(4095), C: nb(0), D: nb(100) }),
      ]),
      cat('Texte', '#7048E8', [
        b('text'), b('text_join'), b('text_length', { VALUE: txt('abc') }), b('text_isEmpty', { VALUE: txt('') }),
        b('text_changeCase', { TEXT: txt('abc') }), b('text_trim', { TEXT: txt(' abc ') }),
        b('text_indexOf', { FIND: txt('b') }), b('text_charAt'), b('text_getSubstring'), b('text_append', { TEXT: txt('') }),
      ]),
      cat('Variables', '#E64980', [], { custom: 'VARIABLE' }),
      cat('Listes', '#A61E4D', [
        b('lists_create_with'), b('lists_repeat', { NUM: nb(5) }), b('lists_length'), b('lists_isEmpty'),
        b('lists_indexOf'), b('lists_getIndex'), b('lists_setIndex'), b('lists_getSublist'), b('lists_split', null, { MODE: 'SPLIT' }),
        b('lists_sort'), b('lists_reverse'), b('math_on_list'),
      ]),
      cat('Fonctions', '#CC5DE8', [], { custom: 'PROCEDURE' }),
    ],
  };
  // controls_if en double : le second propose directement « sinon ».
  window.EB_BOITE.contents.find(c => c.name === 'Logique').contents[1] = { kind: 'block', type: 'controls_if', extraState: { hasElse: true } };
})();
