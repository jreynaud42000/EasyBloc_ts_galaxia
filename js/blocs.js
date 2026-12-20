// blocs.js : blocs propres à la carte Galaxia, générateur MicroPython (API « thingz »)
// et générateur JavaScript pour le simulateur.
//
// API de la carte relevée dans l'éditeur officiel play.thingz.co (générateur Python
// « galaxia_micropython », version 1.0.97, novembre 2026) : modules importés par
// `from thingz import led, button_a, button_b, touch_n, touch_s, touch_e, touch_w,
// accelerometer, compass, sound, radio, temperature, display`.
// Rien n'a encore été vérifié sur une vraie carte : voir ETAT_DU_PROJET.md.
'use strict';

(function () {
  // Champ couleur (field_colour) : retiré du cœur de Blockly en v11, fourni par lib/blockly/field_colour.js
  // (@blockly/field-colour). Enregistré ici, avant toute définition de bloc qui l'utilise.
  if (typeof window.registerFieldColour === 'function' && !Blockly.registry.hasItem(Blockly.registry.Type.FIELD, 'field_colour')) {
    window.registerFieldColour();
    // Palette d'origine (70 couleurs, 7 colonnes), noms en français : infobulles et lecteurs d'écran.
    const PALETTE = {
      '#ffffff': 'Blanc', '#cccccc': 'Gris clair', '#c0c0c0': 'Argent', '#999999': 'Gris', '#666666': 'Gris foncé',
      '#333333': 'Anthracite', '#000000': 'Noir',
      '#ffcccc': 'Rouge pâle', '#ff6666': 'Rouge clair', '#ff0000': 'Rouge', '#cc0000': 'Rouge foncé',
      '#990000': 'Rouge très foncé', '#660000': 'Bordeaux', '#330000': 'Rouge presque noir',
      '#ffcc99': 'Pêche', '#ff9966': 'Orange clair', '#ff9900': 'Orange', '#ff6600': 'Orange vif',
      '#cc6600': 'Orange foncé', '#993300': 'Rouille', '#663300': 'Brun',
      '#ffff99': 'Jaune clair', '#ffff66': 'Jaune pâle', '#ffcc66': 'Or clair', '#ffcc33': 'Or',
      '#cc9933': 'Ocre', '#996633': 'Brun clair', '#663333': 'Brun foncé',
      '#ffffcc': 'Crème', '#ffff33': 'Jaune vif', '#ffff00': 'Jaune', '#ffcc00': 'Ambre',
      '#999900': 'Olive', '#666600': 'Olive foncé', '#333300': 'Olive presque noir',
      '#99ff99': 'Vert clair', '#66ff99': 'Menthe', '#33ff33': 'Vert vif', '#33cc00': 'Vert',
      '#009900': 'Vert foncé', '#006600': 'Vert très foncé', '#003300': 'Vert presque noir',
      '#99ffff': 'Cyan pâle', '#33ffff': 'Cyan vif', '#66cccc': 'Sarcelle clair', '#00cccc': 'Turquoise',
      '#339999': 'Sarcelle', '#336666': 'Sarcelle foncé', '#003333': 'Sarcelle presque noir',
      '#ccffff': 'Bleu d\'eau pâle', '#66ffff': 'Cyan clair', '#33ccff': 'Bleu ciel', '#3366ff': 'Bleu',
      '#3333ff': 'Bleu vif', '#000099': 'Bleu foncé', '#000066': 'Bleu marine',
      '#ccccff': 'Pervenche pâle', '#9999ff': 'Pervenche', '#6666cc': 'Bleu ardoise', '#6633ff': 'Violet',
      '#6600cc': 'Pourpre', '#333399': 'Indigo', '#330099': 'Indigo foncé',
      '#ffccff': 'Magenta pâle', '#ff99ff': 'Magenta clair', '#cc66cc': 'Orchidée', '#cc33cc': 'Magenta',
      '#993399': 'Magenta foncé', '#663366': 'Prune', '#330033': 'Violet presque noir'
    };
    const FC = window.FieldColour;
    if (FC && Blockly.fieldRegistry) {
      class FieldCouleurFr extends FC {
        static fromJson(o) {
          return new FieldCouleurFr(o.colour, undefined,
            Object.assign({ colourOptions: Object.keys(PALETTE), colourTitles: Object.values(PALETTE) }, o));
        }
      }
      Blockly.fieldRegistry.unregister('field_colour');
      Blockly.fieldRegistry.register('field_colour', FieldCouleurFr);
    }
  }
  const P = Blockly.Python;
  const J = Blockly.JavaScript;

  // Priorités d'opérateurs (valeurs identiques en Blockly 10 et 13 ; recopiées pour ne pas dépendre
  // des propriétés ORDER_* dépréciées).
  const PO = { ATOMIC: 0, CALL: 2.2, MULT: 5, ADD: 6, REL: 11, AND: 13, NONE: 99 };
  const JO = { ATOMIC: 0, CALL: 2, AWAIT: 4.8, MULT: 5.1, ADD: 6.2, AND: 13, NONE: 99 };

  P.INDENT = '    ';
  J.INDENT = '  ';

  // ---------------------------------------------------------------- couleurs
  const C = {
    programme: '#E8590C', affichage: '#E03131', entrees: '#495057', capteurs: '#9C8F1E',
    son: '#622D86', radio: '#1864AB', temps: '#1098AD', broches: '#5C6770',
  };
  window.EB_COULEURS = C;

  // ---------------------------------------------------------------- outils
  function importer(module) {           // module de la carte : from thingz import X
    P.definitions_['import_thingz_' + module] = 'from thingz import ' + module;
  }
  function importerModule(nom) {        // module MicroPython : import X
    P.definitions_['import_' + nom] = 'import ' + nom;
  }
  const pv = (b, nom, defaut) => P.valueToCode(b, nom, PO.NONE) || defaut;
  const jv = (b, nom, defaut) => J.valueToCode(b, nom, JO.NONE) || defaut;
  function hexVersRvb(hex) {
    const n = parseInt(hex.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  const NOTES = [
    ['do', '262'], ['do#', '277'], ['ré', '294'], ['ré#', '311'], ['mi', '330'], ['fa', '349'],
    ['fa#', '370'], ['sol', '392'], ['sol#', '415'], ['la', '440'], ['la#', '466'], ['si', '494'],
    ['do aigu', '523'],
  ];
  const BROCHES = ['P0', 'P1', 'P2', 'P6', 'P7', 'P8', 'P12', 'P13', 'P14', 'P15', 'P16', 'P19', 'P20']
    .map(p => [p, p]);
  const BOUTONS = [['A', 'a'], ['B', 'b'], ['A et B', 'ab']];
  const TOUCHES = [['haut (N)', 'n'], ['bas (S)', 's'], ['droite (E)', 'e'], ['gauche (O)', 'w']];
  const ETATS = [['est appuyé', 'is_'], ['a été appuyé', 'was_']];
  const ETATS_TOUCHE = [['est touchée', 'is_'], ['a été touchée', 'was_']];
  const GESTES = [
    ['secouée', 'shake'], ['écran vers le haut', 'face up'], ['écran vers le bas', 'face down'],
    ['penchée à gauche', 'left'], ['penchée à droite', 'right'], ['inclinée vers le haut', 'up'],
    ['inclinée vers le bas', 'down'], ['en chute libre', 'freefall'],
  ];
  const AXES = [['x', 'x'], ['y', 'y'], ['z', 'z']];

  // ---------------------------------------------------------------- définitions
  Blockly.common.defineBlocksWithJsonArray([
    // Programme
    { type: 'g_au_demarrage', message0: 'au démarrage %1 %2', args0: [{ type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }],
      colour: C.programme, tooltip: 'Exécuté une seule fois, quand la carte démarre.' },
    { type: 'g_toujours', message0: 'répéter indéfiniment %1 %2', args0: [{ type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }],
      colour: C.programme, tooltip: 'Exécuté en boucle, après « au démarrage ».' },

    // Affichage
    { type: 'g_afficher', message0: 'afficher %1', args0: [{ type: 'input_value', name: 'VALUE' }],
      previousStatement: null, nextStatement: null, colour: C.affichage,
      tooltip: "Écrit une ligne sur l'écran de la carte (mode console)." },
    { type: 'g_effacer', message0: "effacer l'écran", previousStatement: null, nextStatement: null, colour: C.affichage },
    { type: 'g_mode_ecran', message0: "mettre l'écran en mode %1",
      args0: [{ type: 'field_dropdown', name: 'MODE', options: [['console (texte)', 'console'], ['graphique', 'plot']] }],
      previousStatement: null, nextStatement: null, colour: C.affichage },
    { type: 'g_graph_point', message0: 'ajouter le point %1 au graphique', args0: [{ type: 'input_value', name: 'VALUE', check: 'Number' }],
      inputsInline: true, previousStatement: null, nextStatement: null, colour: C.affichage },
    { type: 'g_graph_echelle', message0: 'échelle du graphique de %1 à %2',
      args0: [{ type: 'input_value', name: 'MIN', check: 'Number' }, { type: 'input_value', name: 'MAX', check: 'Number' }],
      inputsInline: true, previousStatement: null, nextStatement: null, colour: C.affichage },
    { type: 'g_led_couleur', message0: 'allumer la LED en %1', args0: [{ type: 'field_colour', name: 'COULEUR', colour: '#ff0000' }],
      previousStatement: null, nextStatement: null, colour: C.affichage },
    { type: 'g_led_rvb', message0: 'allumer la LED rouge %1 vert %2 bleu %3',
      args0: [{ type: 'input_value', name: 'R', check: 'Number' }, { type: 'input_value', name: 'G', check: 'Number' },
        { type: 'input_value', name: 'B', check: 'Number' }],
      inputsInline: true, previousStatement: null, nextStatement: null, colour: C.affichage, tooltip: 'Chaque valeur de 0 à 255.' },
    { type: 'g_led_eteindre', message0: 'éteindre la LED', previousStatement: null, nextStatement: null, colour: C.affichage },
    { type: 'g_led_lire', message0: 'composante %1 de la LED',
      args0: [{ type: 'field_dropdown', name: 'COMP', options: [['rouge', 'red'], ['verte', 'green'], ['bleue', 'blue']] }],
      output: 'Number', colour: C.affichage },

    // Entrées
    { type: 'g_quand_bouton', message0: 'quand le bouton %1 est appuyé %2 %3',
      args0: [{ type: 'field_dropdown', name: 'BOUTON', options: [['A', 'a'], ['B', 'b']] }, { type: 'input_dummy' },
        { type: 'input_statement', name: 'DO' }], colour: C.entrees },
    { type: 'g_bouton_est', message0: 'bouton %1 %2',
      args0: [{ type: 'field_dropdown', name: 'BOUTON', options: BOUTONS }, { type: 'field_dropdown', name: 'ETAT', options: ETATS }],
      output: 'Boolean', colour: C.entrees,
      tooltip: '« a été appuyé » : vrai une seule fois après chaque appui.' },
    { type: 'g_quand_touche', message0: 'quand la touche %1 est touchée %2 %3',
      args0: [{ type: 'field_dropdown', name: 'TOUCHE', options: TOUCHES }, { type: 'input_dummy' },
        { type: 'input_statement', name: 'DO' }], colour: C.entrees },
    { type: 'g_touche_est', message0: 'touche %1 %2',
      args0: [{ type: 'field_dropdown', name: 'TOUCHE', options: TOUCHES }, { type: 'field_dropdown', name: 'ETAT', options: ETATS_TOUCHE }],
      output: 'Boolean', colour: C.entrees },

    // Broches
    { type: 'g_broche_ecrire', message0: 'mettre la broche %1 à %2',
      args0: [{ type: 'field_dropdown', name: 'BROCHE', options: BROCHES }, { type: 'input_value', name: 'ETAT', check: ['Boolean', 'Number'] }],
      inputsInline: true, previousStatement: null, nextStatement: null, colour: C.broches },
    { type: 'g_broche_lire', message0: 'état logique de la broche %1',
      args0: [{ type: 'field_dropdown', name: 'BROCHE', options: BROCHES }], output: 'Number', colour: C.broches },
    { type: 'g_broche_analogique', message0: 'valeur analogique de la broche %1',
      args0: [{ type: 'field_dropdown', name: 'BROCHE', options: BROCHES }], output: 'Number', colour: C.broches,
      tooltip: 'Nombre entre 0 et 4095.' },
    { type: 'g_broche_pwm', message0: 'MLI sur la broche %1 rapport cyclique %2 %',
      args0: [{ type: 'field_dropdown', name: 'BROCHE', options: BROCHES }, { type: 'input_value', name: 'RAPPORT', check: 'Number' }],
      inputsInline: true, previousStatement: null, nextStatement: null, colour: C.broches,
      tooltip: 'Modulation de largeur d\'impulsion à 50 Hz, rapport cyclique de 0 à 100 %.' },

    // Capteurs
    { type: 'g_acceleration', message0: 'accélération selon %1', args0: [{ type: 'field_dropdown', name: 'AXE', options: AXES }],
      output: 'Number', colour: C.capteurs },
    { type: 'g_quand_geste', message0: 'quand la carte est %1 %2 %3',
      args0: [{ type: 'field_dropdown', name: 'GESTE', options: GESTES }, { type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }],
      colour: C.capteurs },
    { type: 'g_champ_magnetique', message0: 'champ magnétique selon %1', args0: [{ type: 'field_dropdown', name: 'AXE', options: AXES }],
      output: 'Number', colour: C.capteurs },
    { type: 'g_cap', message0: 'cap de la boussole (°)', output: 'Number', colour: C.capteurs },
    { type: 'g_lumiere', message0: 'niveau de lumière', output: 'Number', colour: C.capteurs },
    { type: 'g_temperature', message0: 'température (°C)', output: 'Number', colour: C.capteurs },

    // Son
    { type: 'g_son_duree', message0: 'jouer %1 Hz pendant %2 ms',
      args0: [{ type: 'input_value', name: 'FREQ', check: 'Number' }, { type: 'input_value', name: 'DUREE', check: 'Number' }],
      inputsInline: true, previousStatement: null, nextStatement: null, colour: C.son },
    { type: 'g_son', message0: 'jouer %1 Hz en continu', args0: [{ type: 'input_value', name: 'FREQ', check: 'Number' }],
      inputsInline: true, previousStatement: null, nextStatement: null, colour: C.son },
    { type: 'g_son_arreter', message0: 'arrêter le son', previousStatement: null, nextStatement: null, colour: C.son },
    { type: 'g_son_volume', message0: 'régler le volume à %1 %', args0: [{ type: 'input_value', name: 'VOLUME', check: 'Number' }],
      inputsInline: true, previousStatement: null, nextStatement: null, colour: C.son },
    { type: 'g_note', message0: 'note %1', args0: [{ type: 'field_dropdown', name: 'NOTE', options: NOTES }],
      output: 'Number', colour: C.son, tooltip: 'Fréquence de la note, en hertz.' },

    // Radio
    { type: 'g_radio_envoyer', message0: 'envoyer par radio %1', args0: [{ type: 'input_value', name: 'VALUE' }],
      previousStatement: null, nextStatement: null, colour: C.radio },
    { type: 'g_radio_recu', message0: 'quand un message radio est reçu %1 %2',
      args0: [{ type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], colour: C.radio,
      tooltip: 'Le texte reçu est donné par le bloc « message radio reçu ».' },
    { type: 'g_radio_message', message0: 'message radio reçu', output: null, colour: C.radio },
    { type: 'g_radio_canal', message0: 'choisir le canal radio %1', args0: [{ type: 'input_value', name: 'CANAL', check: 'Number' }],
      inputsInline: true, previousStatement: null, nextStatement: null, colour: C.radio },
    { type: 'g_radio_lire_canal', message0: 'canal radio', output: 'Number', colour: C.radio },

    // Temps
    { type: 'g_attendre', message0: 'attendre %1 %2',
      args0: [{ type: 'input_value', name: 'TEMPS', check: 'Number' },
        { type: 'field_dropdown', name: 'UNITE', options: [['seconde(s)', 's'], ['milliseconde(s)', 'ms']] }],
      inputsInline: true, previousStatement: null, nextStatement: null, colour: C.temps },
    { type: 'g_chrono_demarrer', message0: 'remettre le chronomètre à zéro', previousStatement: null, nextStatement: null, colour: C.temps },
    { type: 'g_chrono_lire', message0: 'temps du chronomètre en %1',
      args0: [{ type: 'field_dropdown', name: 'UNITE', options: [['secondes', 's'], ['millisecondes', 'ms']] }],
      output: 'Number', colour: C.temps },
  ]);

  // Blocs « chapeau » : point de départ d'un programme ou d'un événement.
  const CHAPEAUX = ['g_au_demarrage', 'g_toujours', 'g_quand_bouton', 'g_quand_touche', 'g_quand_geste', 'g_radio_recu'];
  window.EB_CHAPEAUX = CHAPEAUX;

  // ================================================================ MicroPython
  const py = P.forBlock;

  py.g_afficher = b => `print(${pv(b, 'VALUE', "''")})\n`;
  py.g_effacer = () => {
    P.definitions_['def_effacer'] = "def effacer_ecran():\n    print('\\x1b[2J', end='')";
    return 'effacer_ecran()\n';
  };
  py.g_mode_ecran = b => { importer('display'); return `display.${b.getFieldValue('MODE')}.show()\n`; };
  py.g_graph_point = b => { importer('display'); return `display.plot.add_point(${pv(b, 'VALUE', '0')})\n`; };
  py.g_graph_echelle = b => { importer('display'); return `display.plot.set_y_scale(${pv(b, 'MIN', '0')}, ${pv(b, 'MAX', '100')})\n`; };
  py.g_led_couleur = b => { importer('led'); return `led.set_colors(${hexVersRvb(b.getFieldValue('COULEUR')).join(', ')})\n`; };
  py.g_led_rvb = b => { importer('led'); return `led.set_colors(${pv(b, 'R', '0')}, ${pv(b, 'G', '0')}, ${pv(b, 'B', '0')})\n`; };
  py.g_led_eteindre = () => { importer('led'); return 'led.set_colors(0, 0, 0)\n'; };
  py.g_led_lire = b => { importer('led'); return [`led.get_${b.getFieldValue('COMP')}()`, PO.CALL]; };

  py.g_bouton_est = b => {
    const bt = b.getFieldValue('BOUTON'), et = b.getFieldValue('ETAT');
    if (bt === 'ab') {
      importer('button_a'); importer('button_b');
      return [`button_a.${et}pressed() and button_b.${et}pressed()`, PO.AND];
    }
    importer('button_' + bt);
    return [`button_${bt}.${et}pressed()`, PO.CALL];
  };
  py.g_touche_est = b => {
    const t = b.getFieldValue('TOUCHE');
    importer('touch_' + t);
    return [`touch_${t}.${b.getFieldValue('ETAT')}touched()`, PO.CALL];
  };

  function nomBroche(b) { importerModule('machine'); return 'machine.Pin.' + b.getFieldValue('BROCHE'); }
  py.g_broche_ecrire = b => `machine.Pin(${nomBroche(b)}, machine.Pin.OUT).value(1 if ${pv(b, 'ETAT', '0')} else 0)\n`;
  py.g_broche_lire = b => [`machine.Pin(${nomBroche(b)}, machine.Pin.IN).value()`, PO.CALL];
  py.g_broche_analogique = b => [`machine.ADC(machine.Pin(${nomBroche(b)}), atten=machine.ADC.ATTN_11DB).read()`, PO.CALL];
  py.g_broche_pwm = b => {
    const broche = nomBroche(b);
    P.definitions_['mli_base'] = '_sorties_mli = {}';   // partagé avec les servomoteurs (blocs2.js)
    P.definitions_['def_pwm'] = [
      'def regler_mli(broche, rapport, frequence=50):',
      '    sortie = _sorties_mli.get(broche)',
      '    if sortie is None:',
      '        sortie = machine.PWM(machine.Pin(broche), freq=frequence)',
      '        _sorties_mli[broche] = sortie',
      '    sortie.duty_u16(int(65535 * max(0, min(100, rapport)) / 100))',
    ].join('\n');
    return `regler_mli(${broche}, ${pv(b, 'RAPPORT', '0')})\n`;
  };

  py.g_acceleration = b => { importer('accelerometer'); return [`accelerometer.get_${b.getFieldValue('AXE')}()`, PO.CALL]; };
  py.g_champ_magnetique = b => { importer('compass'); return [`compass.get_${b.getFieldValue('AXE')}()`, PO.CALL]; };
  py.g_cap = () => { importer('compass'); return ['compass.heading()', PO.CALL]; };
  py.g_lumiere = () => { importer('led'); return ['led.read_light_level()', PO.CALL]; };
  py.g_temperature = () => { importer('temperature'); return ['temperature()', PO.CALL]; };

  py.g_son_duree = b => {
    importer('sound'); importerModule('time');
    return `sound.set_frequency(${pv(b, 'FREQ', '440')})\ntime.sleep((${pv(b, 'DUREE', '500')}) / 1000)\nsound.set_frequency(0)\n`;
  };
  py.g_son = b => { importer('sound'); return `sound.set_frequency(${pv(b, 'FREQ', '440')})\n`; };
  py.g_son_arreter = () => { importer('sound'); return 'sound.set_frequency(0)\n'; };
  py.g_son_volume = b => { importer('sound'); return `sound.set_volume(${pv(b, 'VOLUME', '100')})\n`; };
  py.g_note = b => [b.getFieldValue('NOTE'), PO.ATOMIC];

  py.g_radio_envoyer = b => { importer('radio'); return `radio.send(str(${pv(b, 'VALUE', "''")}))\n`; };
  py.g_radio_message = () => { P.definitions_['message_radio'] = "message_radio = ''"; return ['message_radio', PO.ATOMIC]; };
  py.g_radio_canal = b => { importer('radio'); return `radio.set_channel(${pv(b, 'CANAL', '1')})\n`; };
  py.g_radio_lire_canal = () => { importer('radio'); return ['radio.get_channel()', PO.CALL]; };

  py.g_attendre = b => {
    importerModule('time');
    const t = pv(b, 'TEMPS', '1');
    return b.getFieldValue('UNITE') === 'ms' ? `time.sleep((${t}) / 1000)\n` : `time.sleep(${t})\n`;
  };
  function chronoPy() {
    importerModule('time');
    P.definitions_['chrono'] = '_chrono = [time.ticks_ms()]';
  }
  py.g_chrono_demarrer = () => { chronoPy(); return '_chrono[0] = time.ticks_ms()\n'; };
  py.g_chrono_lire = b => {
    chronoPy();
    const d = 'time.ticks_diff(time.ticks_ms(), _chrono[0])';
    return b.getFieldValue('UNITE') === 'ms' ? [d, PO.CALL] : [`${d} / 1000`, PO.MULT];
  };
  // « ajouter à » : le générateur standard importe le module `numbers`, absent de MicroPython.
  py.math_change = b => {
    const v = P.nameDB_.getName(b.getFieldValue('VAR'), Blockly.Names.NameType.VARIABLE);
    return `${v} = (${v} if type(${v}) in (int, float) else 0) + ${P.valueToCode(b, 'DELTA', PO.ADD) || '0'}\n`;
  };
  // Les chapeaux sont traités par genererPython() ; seuls, ils ne produisent rien.
  for (const t of CHAPEAUX) py[t] = () => '';

  function corps(gen, bloc) {
    return gen.statementToCode(bloc, 'DO') || gen.INDENT + (gen === P ? 'pass' : '') + '\n';
  }
  function globalesPython(ws) {
    // Blockly 13 : les variables passent par la carte des variables (ws.getAllVariables a disparu).
    const vars = ws.getVariableMap ? ws.getVariableMap().getAllVariables() : ws.getAllVariables();
    const noms = vars.map(v => P.nameDB_.getName(v.getId(), Blockly.Names.NameType.VARIABLE));
    return noms.length ? P.INDENT + 'global ' + noms.join(', ') + '\n' : '';
  }
  const desindenter = (code, indent) => code.split('\n').map(l => l.startsWith(indent) ? l.slice(indent.length) : l).join('\n');

  /** Programme MicroPython complet de l'espace de travail. */
  window.genererPython = function (ws) {
    P.init(ws);
    let demarrage = '', boucle = '', sondage = '';
    const enregistrements = [], noms = new Set();
    const nomUnique = base => { let f = base, i = 2; while (noms.has(f)) f = base + '_' + i++; noms.add(f); return f; };
    for (const b of ws.getTopBlocks(true)) {
      if (!b.isEnabled()) continue;
      switch (b.type) {
        case 'g_au_demarrage': demarrage += desindenter(P.statementToCode(b, 'DO'), P.INDENT); break;
        case 'g_toujours': boucle += P.statementToCode(b, 'DO'); break;
        case 'g_quand_bouton': {
          const bt = b.getFieldValue('BOUTON'), f = nomUnique('quand_bouton_' + bt);
          importer('button_' + bt);
          P.definitions_['%' + f] = `def ${f}(button):\n${globalesPython(ws)}${corps(P, b)}`;
          enregistrements.push(`button_${bt}.on_button_pressed(${f})`);
          break;
        }
        case 'g_quand_touche': {
          const t = b.getFieldValue('TOUCHE'), f = nomUnique('quand_touche_' + t);
          importer('touch_' + t);
          P.definitions_['%' + f] = `def ${f}(button):\n${globalesPython(ws)}${corps(P, b)}`;
          enregistrements.push(`touch_${t}.on_touch_touched(${f})`);
          break;
        }
        case 'g_quand_geste': {
          const g = b.getFieldValue('GESTE'), f = nomUnique('quand_geste_' + g.replace(' ', '_'));
          importer('accelerometer');
          P.definitions_['%' + f] = `def ${f}(gesture):\n${globalesPython(ws)}${corps(P, b)}`;
          enregistrements.push(`accelerometer.on_gesture("${g}", ${f})`);
          break;
        }
        case 'g_radio_recu': {
          importer('radio');
          P.definitions_['message_radio'] = "message_radio = ''";
          sondage += [
            'reception = radio.receive()',
            'if reception:',
            '    message_radio = reception[1] if type(reception) == list else reception',
          ].map(l => P.INDENT + l).join('\n') + '\n' + P.prefixLines(corps(P, b), P.INDENT);
          break;
        }
        case 'g_reseau_recu':   // réseau (reseau.js) : réception sondée dans la boucle principale
          sondage += window.EB_RESEAU.sondagePython(P.prefixLines(corps(P, b), P.INDENT));
          break;
        case 'grove_bouton_lorsque':   // Grove (grove.js) : appui détecté dans la boucle principale (front montant)
          P.blockToCode(b);   // déclare le pilote du bouton
          sondage += P.INDENT + 'if _grove_bouton_front(' + b.getFieldValue('BROCHE') + '):\n' + P.prefixLines(corps(P, b), P.INDENT);
          break;
        default:
          if (b.type.startsWith('procedures_def')) P.blockToCode(b);
      }
    }
    let code = '';
    if (enregistrements.length) code += '# Événements\n' + enregistrements.join('\n') + '\n\n';
    if (demarrage.trim()) code += '# Au démarrage\n' + demarrage + '\n';
    if (boucle || sondage) code += '# Répéter indéfiniment\nwhile True:\n' + sondage + boucle;
    // Certains blocs standard de Blockly testent les nombres avec le module `numbers`,
    // absent de MicroPython : on le remplace par un test de type équivalent.
    return P.finish(code)
      .replace(/^from numbers import Number\n/m, '')
      .replace(/isinstance\((\w+), Number\)/g, 'type($1) in (int, float)')
      .replace(/\n{3,}/g, '\n\n').trim() + '\n';
  };

  // ================================================================ Simulateur (JS)
  // Le code produit est le corps d'une fonction asynchrone qui reçoit l'objet S
  // (voir simulateur.js). Chaque boucle appelle S.boucle() : la page reste réactive
  // et le bouton « Arrêter » interrompt même une boucle sans pause.
  const js = J.forBlock;
  J.INFINITE_LOOP_TRAP = 'await S.boucle();\n';
  J.addReservedWords('S');

  js.g_afficher = b => `S.afficher(${jv(b, 'VALUE', "''")});\n`;
  js.g_effacer = () => 'S.effacer();\n';
  js.g_mode_ecran = b => `S.mode('${b.getFieldValue('MODE')}');\n`;
  js.g_graph_point = b => `S.point(${jv(b, 'VALUE', '0')});\n`;
  js.g_graph_echelle = b => `S.echelle(${jv(b, 'MIN', '0')}, ${jv(b, 'MAX', '100')});\n`;
  js.g_led_couleur = b => `S.led(${hexVersRvb(b.getFieldValue('COULEUR')).join(', ')});\n`;
  js.g_led_rvb = b => `S.led(${jv(b, 'R', '0')}, ${jv(b, 'G', '0')}, ${jv(b, 'B', '0')});\n`;
  js.g_led_eteindre = () => 'S.led(0, 0, 0);\n';
  js.g_led_lire = b => [`S.ledLire('${b.getFieldValue('COMP')}')`, JO.CALL];
  js.g_bouton_est = b => {
    const bt = b.getFieldValue('BOUTON'), et = b.getFieldValue('ETAT');
    if (bt === 'ab') return [`(S.bouton('a', '${et}') && S.bouton('b', '${et}'))`, JO.ATOMIC];
    return [`S.bouton('${bt}', '${et}')`, JO.CALL];
  };
  js.g_touche_est = b => [`S.touche('${b.getFieldValue('TOUCHE')}', '${b.getFieldValue('ETAT')}')`, JO.CALL];
  js.g_broche_ecrire = b => `S.brocheEcrire('${b.getFieldValue('BROCHE')}', ${jv(b, 'ETAT', '0')});\n`;
  js.g_broche_lire = b => [`S.brocheLire('${b.getFieldValue('BROCHE')}')`, JO.CALL];
  js.g_broche_analogique = b => [`S.brocheAnalogique('${b.getFieldValue('BROCHE')}')`, JO.CALL];
  js.g_broche_pwm = b => `S.mli('${b.getFieldValue('BROCHE')}', ${jv(b, 'RAPPORT', '0')});\n`;
  js.g_acceleration = b => [`S.capteur('acc_${b.getFieldValue('AXE')}')`, JO.CALL];
  js.g_champ_magnetique = b => [`S.capteur('mag_${b.getFieldValue('AXE')}')`, JO.CALL];
  js.g_cap = () => ["S.capteur('cap')", JO.CALL];
  js.g_lumiere = () => ["S.capteur('lumiere')", JO.CALL];
  js.g_temperature = () => ["S.capteur('temperature')", JO.CALL];
  js.g_son_duree = b => `await S.sonDuree(${jv(b, 'FREQ', '440')}, ${jv(b, 'DUREE', '500')});\n`;
  js.g_son = b => `S.son(${jv(b, 'FREQ', '440')});\n`;
  js.g_son_arreter = () => 'S.son(0);\n';
  js.g_son_volume = b => `S.volume(${jv(b, 'VOLUME', '100')});\n`;
  js.g_note = b => [b.getFieldValue('NOTE'), JO.ATOMIC];
  js.g_radio_envoyer = b => `S.radioEnvoyer(${jv(b, 'VALUE', "''")});\n`;
  js.g_radio_message = () => ['S.messageRadio', JO.ATOMIC];
  js.g_radio_canal = b => `S.radioCanal(${jv(b, 'CANAL', '1')});\n`;
  js.g_radio_lire_canal = () => ['S.canalRadio', JO.ATOMIC];
  js.g_attendre = b => `await S.attendre((${jv(b, 'TEMPS', '1')})${b.getFieldValue('UNITE') === 's' ? ' * 1000' : ''});\n`;
  js.g_chrono_demarrer = () => 'S.chronoZero();\n';
  js.g_chrono_lire = b => [`S.chrono('${b.getFieldValue('UNITE')}')`, JO.CALL];
  for (const t of CHAPEAUX) js[t] = () => '';

  // Fonctions de l'élève : asynchrones, puisqu'elles peuvent contenir des pauses.
  const defOrig = js.procedures_defreturn;
  js.procedures_defreturn = js.procedures_defnoreturn = function (b, g) {
    const r = defOrig.call(this, b, g);
    for (const k of Object.keys(g.definitions_)) {
      const d = g.definitions_[k];
      if (typeof d === 'string') g.definitions_[k] = d.replace(/^((?:\/\/.*\n)*)function /, '$1async function ');
    }
    return r;
  };
  const appelRet = js.procedures_callreturn;
  js.procedures_callreturn = function (b, g) {
    const [code] = appelRet.call(this, b, g);
    return ['(await ' + code + ')', JO.ATOMIC];
  };
  js.procedures_callnoreturn = function (b, g) {
    const [code] = appelRet.call(this, b, g);
    return 'await ' + code + ';\n';
  };

  /** Corps JavaScript du programme pour le simulateur. */
  window.genererSimulation = function (ws) {
    J.init(ws);
    let demarrage = '', boucle = '', sondage = '';
    const evenements = [];
    for (const b of ws.getTopBlocks(true)) {
      if (!b.isEnabled()) continue;
      switch (b.type) {
        case 'g_au_demarrage': demarrage += J.statementToCode(b, 'DO'); break;
        case 'g_toujours': boucle += J.statementToCode(b, 'DO'); break;
        case 'g_quand_bouton':
          evenements.push(`S.sur('bouton_${b.getFieldValue('BOUTON')}', async () => {\n${J.statementToCode(b, 'DO')}});`); break;
        case 'g_quand_touche':
          evenements.push(`S.sur('touche_${b.getFieldValue('TOUCHE')}', async () => {\n${J.statementToCode(b, 'DO')}});`); break;
        case 'g_quand_geste':
          evenements.push(`S.sur('geste_${b.getFieldValue('GESTE')}', async () => {\n${J.statementToCode(b, 'DO')}});`); break;
        case 'g_radio_recu':
          sondage += `${J.INDENT}if (S.radioRecevoir()) {\n${J.prefixLines(J.statementToCode(b, 'DO'), J.INDENT)}${J.INDENT}}\n`; break;
        case 'g_reseau_recu':
          sondage += `${J.INDENT}if (S.reseauRecevoir()) {
${J.prefixLines(J.statementToCode(b, 'DO'), J.INDENT)}${J.INDENT}}
`; break;
        case 'grove_bouton_lorsque':
          sondage += `${J.INDENT}if (S.front('P${b.getFieldValue('BROCHE').slice(3)}')) {\n${J.prefixLines(J.statementToCode(b, 'DO'), J.INDENT)}${J.INDENT}}\n`; break;
        default:
          if (b.type.startsWith('procedures_def')) J.blockToCode(b);
      }
    }
    let code = evenements.join('\n') + '\n' + demarrage;
    if (boucle || sondage) code += `while (true) {\n${J.INDENT}await S.boucle();\n${sondage}${boucle}}\n`;
    return J.finish(code);
  };
})();
