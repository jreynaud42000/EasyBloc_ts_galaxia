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
      // Grove (grove.js) : un sous-menu par module, comme EasyBloc micro:bit (sous-menus par ordre alphabétique)
      cat('Grove', C.grove, [
        cat('Affichage', C.grove, [
          lbl('Afficheur 4 digits'),
          b('grove_4d_definir'), b('grove_4d_nombre', { VALEUR: nb(0) }), b('grove_4d_chiffre', { VALEUR: nb(0), POSITION: nb(0) }),
          b('grove_4d_points'), b('grove_4d_luminosite', { NIVEAU: nb(7) }), b('grove_4d_effacer'),
          lbl('Écran LCD 16x2'),
          b('grove_lcd_init'), b('grove_lcd_texte', { TEXTE: txt('Bonjour'), X: nb(0), Y: nb(0) }), b('grove_lcd_effacer'), b('grove_lcd_alimenter'),
          lbl('Écran LCD 16x2 RGB (rétroéclairage couleur)'),
          b('grove_lcdrgb_init'), b('grove_lcdrgb_texte', { TEXTE: txt('Bonjour'), X: nb(0), Y: nb(0) }), b('grove_lcdrgb_effacer'),
          b('grove_lcdrgb_alimenter'), b('grove_lcdrgb_fond_couleur'), b('grove_lcdrgb_fond_rvb', { R: nb(255), V: nb(0), B: nb(0) }),
          b('grove_lcdrgb_retro'),
          lbl('Écran OLED 0,96″'),
          b('grove_oled_init'), b('grove_oled_texte', { TEXTE: txt('Bonjour'), X: nb(0), Y: nb(0) }), b('grove_oled_effacer'),
        ]),
        cat('Bouton poussoir', C.grove, [b('grove_bouton_lorsque'), b('grove_bouton_appuye')]),
        cat('Buzzer', C.grove, [b('grove_buzzer_etat'), b('grove_buzzer_bip', { DUREE: nb(200) })]),
        cat('Capteur de couleur', C.grove, [b('grove_couleur_init'), b('grove_couleur_lire')]),
        cat('Capteur de gestes', C.grove, [b('grove_gestes_init'), b('grove_gestes_est'), b('grove_gestes_lire')]),
        cat('Capteur de lumière', C.grove, [b('grove_lumiere')]),
        cat('Détecteur de mouvement (PIR)', C.grove, [b('grove_pir')]),
        cat('Environnement', C.grove, [
          lbl('Température & humidité (capteur I²C)'), b('grove_th_init'), b('grove_th_mesure'),
          lbl('DHT11'), b('grove_dht11_definir'), b('grove_dht11_mesure'),
          lbl('DHT22'), b('grove_dht22_definir'), b('grove_dht22_mesure'),
          lbl('CO₂ (SCD30 / SCD41)'), b('grove_scd30_init'), b('grove_scd30_lire'), b('grove_scd41_init'), b('grove_scd41_lire'),
          lbl('Pression (BMP280)'), b('grove_bmp280'),
          lbl("Qualité de l'air (SGP30)"), b('grove_sgp30'),
        ]),
        cat('Horloge (RTC)', C.grove, [
          b('grove_rtc_regler', { JOUR: nb(1), MOIS: nb(9), ANNEE: nb(2026), HEURE: nb(8), MINUTE: nb(0), SECONDE: nb(0) }),
          b('grove_rtc_lire'), b('grove_rtc_texte'),
        ]),
        cat('Joystick', C.grove, [b('grove_joystick_valeur'), b('grove_joystick_direction'), b('grove_joystick_bouton')]),
        cat('LED', C.grove, [
          lbl('LED'),
          b('grove_led_etat'), b('grove_led_luminosite', { NIVEAU: nb(1023) }),
          lbl('Barre de LED'),
          b('grove_barre_niveau', { NIVEAU: nb(5) }), b('grove_barre_led', { LED: nb(1) }),
          lbl('Ruban RGB (WS2813)'),
          b('grove_ruban_definir'), b('grove_ruban_couleur'), b('grove_ruban_effacer'),
          b('grove_ruban_couleur_index', { INDEX: nb(0) }), b('grove_ruban_effacer_index', { INDEX: nb(0) }),
          b('grove_ruban_perso', { R: nb(255), V: nb(0), B: nb(0) }), b('grove_ruban_perso_index', { INDEX: nb(0), R: nb(255), V: nb(0), B: nb(0) }),
          b('grove_ruban_luminosite', { NIVEAU: nb(100) }),
        ]),
        cat('Lecteur MP3', C.grove, [
          b('grove_mp3_piste', { PISTE: nb(1) }), b('grove_mp3_ordre'), b('grove_mp3_volume', { VOLUME: nb(20) }), b('grove_mp3_mode'),
        ]),
        cat('Moteurs et relais', C.grove, [
          lbl('Relais'), b('grove_relais'),
          lbl('Pilote moteur'), b('grove_moteur_vitesse', { VITESSE: nb(30) }), b('grove_moteur_action'), b('grove_moteur_defaut'),
          lbl('Pilote 16 servos (PCA9685)'), b('grove_pca_init'), b('grove_pca_angle', { VOIE: nb(0), ANGLE: nb(90) }),
          b('grove_pca_continu', { VOIE: nb(0), VITESSE: nb(50) }),
        ]),
        cat('Potentiomètre', C.grove, [b('grove_potentiometre'), b('grove_potentiometre', null, { UNITE: 'angle' })]),
        cat('Ultrason', C.grove, [b('grove_ultrason_cm'), b('grove_ultrason_pouces')]),
      ]),
      // Réseau (blocs2.js et reseau.js) : programme de technologie cycle 4, circulation de l'information dans un réseau
      cat('Réseau', C.reseau, [
        lbl('Wi-Fi'),
        b('g_wifi_connecter', { SSID: txt('Labo-Techno'), MDP: txt('mot de passe') }), b('g_wifi_connecte'), b('g_wifi_scanner'),
        b('g_wifi_point_acces', { SSID: txt('Galaxia-1'), MDP: txt('galaxia123') }),
        lbl('Adresses'),
        b('g_wifi_ip'), b('g_wifi_info'),
        b('g_wifi_ip_fixe', { IP: txt('192.168.1.20'), MASQUE: txt('255.255.255.0'), PASSERELLE: txt('192.168.1.1') }),
        lbl('Messages entre cartes'),
        b('g_reseau_envoyer', { VALUE: txt('bonjour'), IP: txt('192.168.1.20') }), b('g_reseau_recu'),
        b('g_reseau_message'), b('g_reseau_expediteur'),
        lbl('Internet'),
        b('g_http_get', { URL: txt('http://example.com') }),
        lbl('Chiffrement'),
        b('g_chiffrer', { TEXTE: txt('bonjour'), CLE: nb(3) }),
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
