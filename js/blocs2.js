// blocs2.js : blocs complémentaires (V0.2), sur le modèle de la boîte à outils Galaxia
// de l'éditeur blocs (relevée le 28/11/2026). Les générateurs sont écrits pour EasyBloc :
// API de la carte (`thingz`) pour l'écran, les boutons et les capteurs ; modules
// MicroPython standard (machine, neopixel, dht, network, urequests) pour le reste.
'use strict';

(function () {
  const P = Blockly.Python, J = Blockly.JavaScript;
  const PO = { ATOMIC: 0, CALL: 2.2, MULT: 5, REL: 11, NONE: 99 };
  const JO = { ATOMIC: 0, CALL: 2, REL: 9, NONE: 99 };
  const C = Object.assign(window.EB_COULEURS, { modules: '#2B8A3E', reseau: '#0B7285', maths: '#5C940D' });

  const importer = m => { P.definitions_['import_thingz_' + m] = 'from thingz import ' + m; };
  const importerModule = m => { P.definitions_['import_' + m] = 'import ' + m; };
  const pv = (b, n, d) => P.valueToCode(b, n, PO.NONE) || d;
  const jv = (b, n, d) => J.valueToCode(b, n, JO.NONE) || d;
  const rvb = hex => { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const hexPy = hex => '0x' + hex.slice(1).toUpperCase();
  const broche = b => { importerModule('machine'); return 'machine.Pin.' + b.getFieldValue('BROCHE'); };
  const nomB = b => b.getFieldValue('BROCHE');

  const BROCHES = ['P0', 'P1', 'P2', 'P6', 'P7', 'P8', 'P12', 'P13', 'P14', 'P15', 'P16', 'P19', 'P20'].map(p => [p, p]);
  const fBroche = { type: 'field_dropdown', name: 'BROCHE', options: BROCHES };
  const fCouleur = { type: 'field_colour', name: 'COULEUR', colour: '#ff0000' };
  const inst = { previousStatement: null, nextStatement: null };

  Blockly.common.defineBlocksWithJsonArray([
    // Affichage
    { type: 'g_afficher_texte_valeur', message0: 'afficher %1 %2', args0: [{ type: 'input_value', name: 'TEXTE' }, { type: 'input_value', name: 'VALEUR' }],
      inputsInline: true, ...inst, colour: C.affichage, tooltip: 'Écrit le texte puis la valeur sur une même ligne.' },
    { type: 'g_ecran_texte_xy', message0: 'écrire %1 en x %2 y %3 couleur %4',
      args0: [{ type: 'input_value', name: 'TEXTE' }, { type: 'input_value', name: 'X', check: 'Number' }, { type: 'input_value', name: 'Y', check: 'Number' }, fCouleur],
      inputsInline: true, ...inst, colour: C.affichage, tooltip: 'Écran de 160 × 128 pixels ; (0, 0) en haut à gauche.' },
    { type: 'g_ecran_rectangle', message0: 'rectangle x %1 y %2 largeur %3 hauteur %4 couleur %5',
      args0: [{ type: 'input_value', name: 'X', check: 'Number' }, { type: 'input_value', name: 'Y', check: 'Number' },
        { type: 'input_value', name: 'L', check: 'Number' }, { type: 'input_value', name: 'H', check: 'Number' }, fCouleur],
      inputsInline: true, ...inst, colour: C.affichage, tooltip: 'Rectangle plein sur l\'écran de 160 × 128 pixels.' },
    { type: 'g_led_composante', message0: 'régler la composante %1 de la LED à %2',
      args0: [{ type: 'field_dropdown', name: 'COMP', options: [['rouge', 'red'], ['verte', 'green'], ['bleue', 'blue']] }, { type: 'input_value', name: 'VALEUR', check: 'Number' }],
      inputsInline: true, ...inst, colour: C.affichage },

    // Boutons, temps, capteurs, broches
    { type: 'g_nb_appuis', message0: "nombre d'appuis sur le bouton %1", args0: [{ type: 'field_dropdown', name: 'BOUTON', options: [['A', 'a'], ['B', 'b']] }],
      output: 'Number', colour: C.entrees, tooltip: "Nombre d'appuis depuis la dernière lecture." },
    { type: 'g_nb_touches', message0: 'nombre de contacts sur la touche %1',
      args0: [{ type: 'field_dropdown', name: 'TOUCHE', options: [['haut (N)', 'n'], ['bas (S)', 's'], ['droite (E)', 'e'], ['gauche (O)', 'w']] }],
      output: 'Number', colour: C.entrees },
    { type: 'g_attendre_jusqua', message0: "attendre jusqu'à %1", args0: [{ type: 'input_value', name: 'COND', check: 'Boolean' }],
      ...inst, colour: C.temps },
    { type: 'g_geste_est', message0: 'la carte est %1',
      args0: [{ type: 'field_dropdown', name: 'GESTE', options: [['secouée', 'shake'], ['écran vers le haut', 'face up'], ['écran vers le bas', 'face down'],
        ['penchée à gauche', 'left'], ['penchée à droite', 'right'], ['inclinée vers le haut', 'up'], ['inclinée vers le bas', 'down'], ['en chute libre', 'freefall']] }],
      output: 'Boolean', colour: C.capteurs },
    { type: 'g_inclinaison', message0: 'inclinaison %1 (°)',
      args0: [{ type: 'field_dropdown', name: 'AXE', options: [['avant-arrière (tangage)', 'pitch'], ['gauche-droite (roulis)', 'roll']] }],
      output: 'Number', colour: C.capteurs, tooltip: "Angle calculé à partir de l'accéléromètre." },
    { type: 'g_boussole_calibrer', message0: 'calibrer la boussole', ...inst, colour: C.capteurs },
    { type: 'g_mli_arreter', message0: 'arrêter la MLI sur la broche %1', args0: [fBroche], ...inst, colour: C.broches },
    { type: 'g_tension', message0: 'tension sur la broche %1 (V)', args0: [fBroche], output: 'Number', colour: C.broches },

    // Modules externes
    { type: 'g_servo', message0: 'servomoteur sur %1 angle %2 °', args0: [fBroche, { type: 'input_value', name: 'ANGLE', check: 'Number' }],
      inputsInline: true, ...inst, colour: C.modules, tooltip: 'Angle de 0 à 180°.' },
    { type: 'g_servo_continu', message0: 'servomoteur à rotation continue sur %1 vitesse %2 %',
      args0: [fBroche, { type: 'input_value', name: 'VITESSE', check: 'Number' }],
      inputsInline: true, ...inst, colour: C.modules, tooltip: 'Vitesse de -100 % à 100 % ; 0 arrête le moteur.' },
    { type: 'g_buzzer', message0: 'buzzer sur %1 jouer %2 Hz pendant %3 ms',
      args0: [fBroche, { type: 'input_value', name: 'FREQ', check: 'Number' }, { type: 'input_value', name: 'DUREE', check: 'Number' }],
      inputsInline: true, ...inst, colour: C.modules },
    { type: 'g_np_definir', message0: 'ruban Neopixel sur %1 de %2 LED', args0: [fBroche, { type: 'input_value', name: 'N', check: 'Number' }],
      inputsInline: true, ...inst, colour: C.modules, tooltip: 'À placer dans « au démarrage », avant les autres blocs Neopixel.' },
    { type: 'g_np_led', message0: 'Neopixel sur %1 allumer la LED n° %2 en %3',
      args0: [fBroche, { type: 'input_value', name: 'INDEX', check: 'Number' }, fCouleur], inputsInline: true, ...inst, colour: C.modules,
      tooltip: 'Les LED sont numérotées à partir de 0.' },
    { type: 'g_np_tout', message0: 'Neopixel sur %1 allumer tout en %2', args0: [fBroche, fCouleur], ...inst, colour: C.modules },
    { type: 'g_np_eteindre', message0: 'Neopixel sur %1 tout éteindre', args0: [fBroche], ...inst, colour: C.modules },
    { type: 'g_ultrason', message0: 'distance mesurée par le capteur à ultrasons sur %1 (cm)', args0: [fBroche],
      output: 'Number', colour: C.modules, tooltip: 'Capteur Grove à une broche ; -1 si aucun écho.' },
    { type: 'g_dht', message0: '%1 du capteur %2 sur %3',
      args0: [{ type: 'field_dropdown', name: 'GRANDEUR', options: [['température (°C)', 't'], ['humidité (%)', 'h']] },
        { type: 'field_dropdown', name: 'MODELE', options: [['DHT11', 'DHT11'], ['DHT22', 'DHT22']] }, fBroche],
      output: 'Number', colour: C.modules, tooltip: 'Une mesure au plus par seconde (DHT11) ou toutes les 2 s (DHT22).' },
    { type: 'g_module_numerique', message0: 'état du module %1 sur %2',
      args0: [{ type: 'field_dropdown', name: 'MODULE', options: [['bouton', 'bouton'], ['interrupteur', 'interrupteur'], ['détecteur de mouvement', 'mouvement'],
        ['capteur d\'inclinaison', 'inclinaison'], ['suiveur de ligne', 'ligne']] }, fBroche],
      output: 'Number', colour: C.modules, tooltip: '0 ou 1.' },
    { type: 'g_module_analogique', message0: 'valeur du module %1 sur %2',
      args0: [{ type: 'field_dropdown', name: 'MODULE', options: [['potentiomètre', 'potentiometre'], ['capteur de lumière', 'lumiere'],
        ['capteur de son', 'son'], ['humidité du sol', 'sol']] }, fBroche],
      output: 'Number', colour: C.modules, tooltip: 'Nombre entre 0 et 4095.' },
    { type: 'g_module_sortie', message0: 'mettre le module %1 sur %2 à %3',
      args0: [{ type: 'field_dropdown', name: 'MODULE', options: [['LED', 'led'], ['relais', 'relais'], ['moteur vibrant', 'vibreur']] }, fBroche,
        { type: 'input_value', name: 'ETAT', check: ['Boolean', 'Number'] }],
      inputsInline: true, ...inst, colour: C.modules },

    // Réseau
    { type: 'g_wifi_connecter', message0: 'se connecter au Wi-Fi %1 mot de passe %2',
      args0: [{ type: 'input_value', name: 'SSID' }, { type: 'input_value', name: 'MDP' }], inputsInline: true, ...inst, colour: C.reseau,
      tooltip: 'Attend la connexion 10 secondes au plus.' },
    { type: 'g_wifi_connecte', message0: 'connecté au Wi-Fi', output: 'Boolean', colour: C.reseau },
    { type: 'g_wifi_ip', message0: 'adresse IP de la carte', output: 'String', colour: C.reseau },
    { type: 'g_http_get', message0: 'contenu de la page web %1', args0: [{ type: 'input_value', name: 'URL' }], output: 'String', colour: C.reseau,
      tooltip: 'Requête HTTP GET ; nécessite une connexion Wi-Fi.' },

    // Maths
    { type: 'g_map', message0: 'convertir %1 de %2 – %3 vers %4 – %5',
      args0: ['VALEUR', 'A', 'B', 'C', 'D'].map(n => ({ type: 'input_value', name: n, check: 'Number' })),
      inputsInline: true, output: 'Number', colour: C.maths, tooltip: 'Règle de trois : change d\'échelle une valeur.' },
  ]);

  // ================================================================ MicroPython
  const py = P.forBlock;
  const mliBase = () => { importerModule('machine'); P.definitions_['mli_base'] = '_sorties_mli = {}'; };

  py.g_afficher_texte_valeur = b => `print(str(${pv(b, 'TEXTE', "''")}) + ' ' + str(${pv(b, 'VALEUR', "''")}))\n`;
  py.g_ecran_texte_xy = b => { importer('display');
    return `display.raw.Text(${pv(b, 'X', '0')}, ${pv(b, 'Y', '0')}, str(${pv(b, 'TEXTE', "''")}), ${hexPy(b.getFieldValue('COULEUR'))}).show(True)\n`; };
  py.g_ecran_rectangle = b => { importer('display');
    return `display.raw.Rect(${pv(b, 'X', '0')}, ${pv(b, 'Y', '0')}, ${pv(b, 'L', '10')}, ${pv(b, 'H', '10')}, ${hexPy(b.getFieldValue('COULEUR'))}).show(True)\n`; };
  py.g_led_composante = b => { importer('led'); return `led.set_${b.getFieldValue('COMP')}(${pv(b, 'VALEUR', '0')})\n`; };
  py.g_nb_appuis = b => { importer('button_' + b.getFieldValue('BOUTON')); return [`button_${b.getFieldValue('BOUTON')}.get_presses()`, PO.CALL]; };
  py.g_nb_touches = b => { importer('touch_' + b.getFieldValue('TOUCHE')); return [`touch_${b.getFieldValue('TOUCHE')}.get_touches()`, PO.CALL]; };
  py.g_attendre_jusqua = b => { importerModule('time'); return `while not (${pv(b, 'COND', 'True')}):\n${P.INDENT}time.sleep(0.01)\n`; };
  py.g_geste_est = b => { importer('accelerometer'); return [`accelerometer.current_gesture() == '${b.getFieldValue('GESTE')}'`, PO.REL]; };
  py.g_inclinaison = b => {
    importer('accelerometer'); importerModule('math');
    return b.getFieldValue('AXE') === 'pitch'
      ? ['math.degrees(math.atan2(accelerometer.get_y(), -accelerometer.get_z()))', PO.CALL]
      : ['math.degrees(math.atan2(accelerometer.get_x(), math.sqrt(accelerometer.get_y() ** 2 + accelerometer.get_z() ** 2)))', PO.CALL];
  };
  py.g_boussole_calibrer = () => { importer('compass'); return 'compass.calibrate()\n'; };
  py.g_mli_arreter = b => { mliBase(); const p = broche(b);
    return `if ${p} in _sorties_mli:\n${P.INDENT}_sorties_mli.pop(${p}).deinit()\n`; };
  py.g_tension = b => [`machine.ADC(machine.Pin(${broche(b)}), atten=machine.ADC.ATTN_11DB).read() * 3.6 / 4095`, PO.MULT];

  function servoBase() {
    mliBase();
    P.definitions_['def_servo'] = [
      'def regler_servo(broche, largeur_ms):',
      '    sortie = _sorties_mli.get(broche)',
      '    if sortie is None or sortie.freq() != 50:',
      '        sortie = machine.PWM(machine.Pin(broche), freq=50)',
      '        _sorties_mli[broche] = sortie',
      '    sortie.duty_u16(int(65535 * largeur_ms / 20))',
    ].join('\n');
  }
  py.g_servo = b => { servoBase(); return `regler_servo(${broche(b)}, 0.5 + max(0, min(180, ${pv(b, 'ANGLE', '90')})) / 90)\n`; };
  py.g_servo_continu = b => { servoBase(); return `regler_servo(${broche(b)}, 1.5 + max(-100, min(100, ${pv(b, 'VITESSE', '0')})) / 200)\n`; };
  py.g_buzzer = b => {
    importerModule('time'); importerModule('machine');
    P.definitions_['def_buzzer'] = [
      'def jouer_buzzer(broche, frequence, duree_ms):',
      '    if frequence <= 0:',
      '        time.sleep_ms(int(duree_ms))',
      '        return',
      '    sortie = machine.PWM(machine.Pin(broche))',
      '    sortie.freq(int(frequence))',
      '    sortie.duty_u16(32768)',
      '    time.sleep_ms(int(duree_ms))',
      '    sortie.deinit()',
    ].join('\n');
    return `jouer_buzzer(${broche(b)}, ${pv(b, 'FREQ', '440')}, ${pv(b, 'DUREE', '500')})\n`;
  };
  const npNom = b => 'ruban_' + nomB(b);
  py.g_np_definir = b => { importerModule('neopixel'); return `${npNom(b)} = neopixel.NeoPixel(machine.Pin(${broche(b)}), int(${pv(b, 'N', '8')}))\n`; };
  py.g_np_led = b => { importerModule('neopixel');
    return `${npNom(b)}[int(${pv(b, 'INDEX', '0')})] = (${rvb(b.getFieldValue('COULEUR')).join(', ')})\n${npNom(b)}.write()\n`; };
  py.g_np_tout = b => { importerModule('neopixel'); return `${npNom(b)}.fill((${rvb(b.getFieldValue('COULEUR')).join(', ')}))\n${npNom(b)}.write()\n`; };
  py.g_np_eteindre = b => { importerModule('neopixel'); return `${npNom(b)}.fill((0, 0, 0))\n${npNom(b)}.write()\n`; };
  py.g_ultrason = b => {
    importerModule('time'); importerModule('machine');
    P.definitions_['def_ultrason'] = [
      'def distance_ultrason(broche):',
      '    signal = machine.Pin(broche, machine.Pin.OUT)',
      '    signal.value(0)',
      '    time.sleep_us(2)',
      '    signal.value(1)',
      '    time.sleep_us(10)',
      '    signal.value(0)',
      '    signal = machine.Pin(broche, machine.Pin.IN)',
      '    duree = machine.time_pulse_us(signal, 1, 30000)',
      '    return round(duree / 58, 1) if duree > 0 else -1',
    ].join('\n');
    return [`distance_ultrason(${broche(b)})`, PO.CALL];
  };
  py.g_dht = b => {
    importerModule('dht'); const p = broche(b), m = b.getFieldValue('MODELE'), nom = m.toLowerCase() + '_' + nomB(b);
    P.definitions_['obj_' + nom] = `${nom} = dht.${m}(machine.Pin(${p}))`;
    P.definitions_['def_dht'] = [
      'def mesure_dht(capteur, grandeur):',
      '    try:',
      '        capteur.measure()',
      '    except OSError:',
      '        return -999',
      "    return capteur.temperature() if grandeur == 't' else capteur.humidity()",
    ].join('\n');
    return [`mesure_dht(${nom}, '${b.getFieldValue('GRANDEUR')}')`, PO.CALL];
  };
  py.g_module_numerique = b => [`machine.Pin(${broche(b)}, machine.Pin.IN).value()`, PO.CALL];
  py.g_module_analogique = b => [`machine.ADC(machine.Pin(${broche(b)}), atten=machine.ADC.ATTN_11DB).read()`, PO.CALL];
  py.g_module_sortie = b => `machine.Pin(${broche(b)}, machine.Pin.OUT).value(1 if ${pv(b, 'ETAT', '0')} else 0)\n`;

  function wifiBase() {
    importerModule('network'); importerModule('time');
    P.definitions_['def_wifi'] = [
      '_wifi = network.WLAN(network.STA_IF)',
      'def connecter_wifi(ssid, mot_de_passe, delai=10):',
      '    _wifi.active(True)',
      '    if not _wifi.isconnected():',
      '        _wifi.connect(ssid, mot_de_passe)',
      '        debut = time.time()',
      '        while not _wifi.isconnected() and time.time() - debut < delai:',
      '            time.sleep(0.2)',
      '    return _wifi.isconnected()',
    ].join('\n');
  }
  py.g_wifi_connecter = b => { wifiBase(); return `connecter_wifi(str(${pv(b, 'SSID', "''")}), str(${pv(b, 'MDP', "''")}))\n`; };
  py.g_wifi_connecte = () => { wifiBase(); return ['_wifi.isconnected()', PO.CALL]; };
  py.g_wifi_ip = () => { wifiBase(); return ['_wifi.ifconfig()[0]', PO.CALL]; };
  py.g_http_get = b => {
    P.definitions_['def_http'] = [
      'try:',
      '    import urequests as requests',
      'except ImportError:',
      '    import requests',
      'def lire_page(url):',
      '    reponse = requests.get(url)',
      '    texte = reponse.text',
      '    reponse.close()',
      '    return texte',
    ].join('\n');
    return [`lire_page(str(${pv(b, 'URL', "''")}))`, PO.CALL];
  };
  py.g_map = b => [`(${pv(b, 'VALEUR', '0')} - ${pv(b, 'A', '0')}) * (${pv(b, 'D', '100')} - ${pv(b, 'C', '0')}) / (${pv(b, 'B', '1023')} - ${pv(b, 'A', '0')}) + ${pv(b, 'C', '0')}`, PO.NONE];

  // ================================================================ Simulateur
  const js = J.forBlock;
  const q = s => `'${s}'`;
  js.g_afficher_texte_valeur = b => `S.afficher(S.texte(${jv(b, 'TEXTE', "''")}) + ' ' + S.texte(${jv(b, 'VALEUR', "''")}));\n`;
  js.g_ecran_texte_xy = b => `S.ecranTexte(S.texte(${jv(b, 'TEXTE', "''")}), ${jv(b, 'X', '0')}, ${jv(b, 'Y', '0')}, ${q(b.getFieldValue('COULEUR'))});\n`;
  js.g_ecran_rectangle = b => `S.ecranRect(${jv(b, 'X', '0')}, ${jv(b, 'Y', '0')}, ${jv(b, 'L', '10')}, ${jv(b, 'H', '10')}, ${q(b.getFieldValue('COULEUR'))});\n`;
  js.g_led_composante = b => `S.ledComposante(${q(b.getFieldValue('COMP'))}, ${jv(b, 'VALEUR', '0')});\n`;
  js.g_nb_appuis = b => [`S.appuis(${q(b.getFieldValue('BOUTON'))})`, JO.CALL];
  js.g_nb_touches = b => [`S.contacts(${q(b.getFieldValue('TOUCHE'))})`, JO.CALL];
  js.g_attendre_jusqua = b => `while (!(${jv(b, 'COND', 'true')})) {\n${J.INDENT}await S.attendre(10);\n}\n`;
  js.g_geste_est = b => [`(S.gesteActuel() === ${q(b.getFieldValue('GESTE'))})`, JO.ATOMIC];
  js.g_inclinaison = b => [`S.inclinaison(${q(b.getFieldValue('AXE'))})`, JO.CALL];
  js.g_boussole_calibrer = () => "S.afficherInfo('Calibration de la boussole (simulée).');\n";
  js.g_mli_arreter = b => `S.mliArreter(${q(nomB(b))});\n`;
  js.g_tension = b => [`(S.brocheAnalogique(${q(nomB(b))}) * 3.6 / 4095)`, JO.ATOMIC];
  js.g_servo = b => `S.servo(${q(nomB(b))}, ${jv(b, 'ANGLE', '90')});\n`;
  js.g_servo_continu = b => `S.servoContinu(${q(nomB(b))}, ${jv(b, 'VITESSE', '0')});\n`;
  js.g_buzzer = b => `await S.buzzer(${q(nomB(b))}, ${jv(b, 'FREQ', '440')}, ${jv(b, 'DUREE', '500')});\n`;
  js.g_np_definir = b => `S.npDefinir(${q(nomB(b))}, ${jv(b, 'N', '8')});\n`;
  js.g_np_led = b => `S.npLed(${q(nomB(b))}, ${jv(b, 'INDEX', '0')}, ${q(b.getFieldValue('COULEUR'))});\n`;
  js.g_np_tout = b => `S.npTout(${q(nomB(b))}, ${q(b.getFieldValue('COULEUR'))});\n`;
  js.g_np_eteindre = b => `S.npTout(${q(nomB(b))}, '#000000');\n`;
  js.g_ultrason = () => ["S.capteur('distance')", JO.CALL];
  js.g_dht = b => [b.getFieldValue('GRANDEUR') === 't' ? "S.capteur('temperature')" : "S.capteur('humidite')", JO.CALL];
  js.g_module_numerique = b => [`S.brocheLire(${q(nomB(b))})`, JO.CALL];
  js.g_module_analogique = b => [`S.brocheAnalogique(${q(nomB(b))})`, JO.CALL];
  js.g_module_sortie = b => `S.brocheEcrire(${q(nomB(b))}, ${jv(b, 'ETAT', '0')});\n`;
  js.g_wifi_connecter = b => `await S.wifiConnecter(${jv(b, 'SSID', "''")});\n`;
  js.g_wifi_connecte = () => ['S.wifiConnecte', JO.ATOMIC];
  js.g_wifi_ip = () => ['S.wifiIp()', JO.CALL];
  js.g_http_get = b => [`(await S.httpGet(${jv(b, 'URL', "''")}))`, JO.ATOMIC];
  js.g_map = b => [`((${jv(b, 'VALEUR', '0')} - ${jv(b, 'A', '0')}) * (${jv(b, 'D', '100')} - ${jv(b, 'C', '0')}) / (${jv(b, 'B', '1023')} - ${jv(b, 'A', '0')}) + ${jv(b, 'C', '0')})`, JO.ATOMIC];
})();
