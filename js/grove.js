// grove.js : catégorie Grove complète : LED, ruban RGB, afficheur 4 digits, ultrasons, joystick, potentiomètre, bouton
// poussoir, lumière, mouvement, buzzer, lecteur MP3, relais, écrans OLED / LCD / LCD RGB, barre de LED, BMP280, SGP30,
// horloge RTC, PCA9685, gestes PAJ7620, AHT20/DHT20, DHT11/DHT22, couleur, moteurs DRV8830, CO2 SCD30/SCD41. Définitions des blocs, générateurs MicroPython et pilotes REPRIS TELS QUELS
// d'EasyBloc micro:bit (un.js, commit 5a2868d) ; ils écrivent du code micro:bit (pin0.write_digital, sleep…), que la
// « couche de compatibilité micro:bit » ci-dessous rend exécutable sur la Galaxia (machine.Pin, machine.PWM, machine.ADC).
// Adaptations Galaxia : broches et ports Grove de la Galaxia ; i2c (SoftI2C sur P19 / P20) et uart (UART 1) au format
// micro:bit ; neopixel via _NeoPixelMB (show/clear) ; ultrasons via machine.Pin ; DHT via le module dht ;
// « lorsque le bouton poussoir » sondé dans la boucle principale (blocs.js). Simulation propre à la Galaxia (en bas).
'use strict';

(function () {
    const P = Blockly.Python, J = Blockly.JavaScript;
    const C = window.EB_COULEURS;
    const COULEUR_GROVE = '#2B8A3E';
    C.grove = COULEUR_GROVE;
    // Broches de la Galaxia (valeurs au format micro:bit : la couche de compatibilité définit pin0, pin1…).
    const BROCHES_GROVE = ['P0', 'P1', 'P2', 'P6', 'P7', 'P8', 'P12', 'P13', 'P14', 'P15', 'P16', 'P19', 'P20']
        .map(p => [p, 'pin' + p.slice(1)]);
    const COULEURS_GROVE = [
        ["rouge", "0xFF0000"], ["orange", "0xFF7F00"], ["jaune", "0xFFFF00"],
        ["vert", "0x00FF00"], ["bleu", "0x0000FF"], ["indigo", "0x4B0082"],
        ["violet", "0x8B00FF"], ["blanc", "0xFFFFFF"], ["noir", "0x000000"]
    ];
    const menuBroche = () => new Blockly.FieldDropdown(BROCHES_GROVE);
    const menuCouleur = () => new Blockly.FieldDropdown(COULEURS_GROVE);
    window.EB_BROCHES_GROVE = BROCHES_GROVE;

    // ---------------------------------------------------------------- couche de compatibilité micro:bit
    function versTexte(block, nomEntree, defaut) {
        return 'str(' + (P.valueToCode(block, nomEntree, P.ORDER_NONE) || (defaut || '""')) + ')';
    }
    function importerModule(nom) { P.definitions_['import_' + nom] = 'import ' + nom; }
    function importerMicrobit() {
        importerModule('machine'); importerModule('time');
        P.definitions_['grove_compat'] = [
            '# >>> pilote compat_microbit',
            '# Couche de compatibilite : broches et fonctions de la micro:bit, sur la Galaxia.',
            'class _BrocheMB:',
            '    NO_PULL = 0',
            '    PULL_UP = 1',
            '    PULL_DOWN = 2',
            '    def __init__(self, n):',
            '        self.n = n',
            '        self._mode = None',
            '        self._obj = None',
            '    def _passer(self, mode):',
            '        if self._mode == mode:',
            '            return self._obj',
            '        if self._mode == "mli":',
            '            self._obj.deinit()',
            '        if mode == "sortie":',
            '            self._obj = machine.Pin(self.n, machine.Pin.OUT)',
            '        elif mode == "entree":',
            '            self._obj = machine.Pin(self.n, machine.Pin.IN)',
            '        elif mode == "mli":',
            '            self._obj = machine.PWM(machine.Pin(self.n), freq=1000)',
            '        else:',
            '            self._obj = machine.ADC(machine.Pin(self.n), atten=machine.ADC.ATTN_11DB)',
            '        self._mode = mode',
            '        return self._obj',
            '    def write_digital(self, v):',
            '        self._passer("sortie").value(1 if v else 0)',
            '    def read_digital(self):',
            '        return self._passer("entree").value()',
            '    def write_analog(self, v):',
            '        self._passer("mli").duty_u16(int(max(0, min(1023, v)) * 64))',
            '    def set_analog_period(self, ms):',
            '        self._passer("mli").freq(int(1000 / max(1, ms)))',
            '    def read_analog(self):',
            '        return self._passer("analogique").read() * 1023 // 4095',
            '    def set_pull(self, mode):',
            '        self._passer("entree")',
            '',
            BROCHES_GROVE.map(([p, v]) => v + ' = _BrocheMB(machine.Pin.' + p + ')').join('\n'),
            '',
            'def sleep(ms):',
            '    time.sleep_ms(int(ms))',
            '',
            'def running_time():',
            '    return time.ticks_ms()',
            '',
            'class _NeoPixelMB:',
            '    def __init__(self, broche, n):',
            '        import neopixel',
            '        self._np = neopixel.NeoPixel(machine.Pin(broche.n), n)',
            '    def __setitem__(self, i, c):',
            '        self._np[i] = c',
            '    def __getitem__(self, i):',
            '        return self._np[i]',
            '    def __len__(self):',
            '        return len(self._np)',
            '    def fill(self, c):',
            '        self._np.fill(c)',
            '    def show(self):',
            '        self._np.write()',
            '    def clear(self):',
            '        self._np.fill((0, 0, 0))',
            '        self._np.write()',
            '',
            '# Bus I2C au format micro:bit (i2c.init / write / read) : port Grove 1, SCL = P19, SDA = P20.',
            'class _I2cMB:',
            '    def __init__(self):',
            '        self._bus = None',
            '    def init(self, freq=100000, sda=None, scl=None):',
            '        if self._bus is None or sda is not None or scl is not None:',
            '            scl = scl or pin19',
            '            sda = sda or pin20',
            '            self._bus = machine.SoftI2C(scl=machine.Pin(scl.n), sda=machine.Pin(sda.n), freq=freq)',
            '    def _b(self):',
            '        if self._bus is None:',
            '            self.init()',
            '        return self._bus',
            '    def write(self, adr, tampon, repeat=False):',
            '        self._b().writeto(adr, tampon, not repeat)',
            '    def read(self, adr, n, repeat=False):',
            '        return self._b().readfrom(adr, n, not repeat)',
            '    def scan(self):',
            '        return self._b().scan()',
            '',
            'i2c = _I2cMB()',
            '',
            '# Liaison serie au format micro:bit (uart.init(9600, tx=..., rx=...)) : UART 1 de la Galaxia.',
            '# uart.init(115200) sans broches rend la liaison a l USB sur la micro:bit : rien a faire ici.',
            'class _UartMB:',
            '    def __init__(self):',
            '        self._u = None',
            '    def init(self, baudrate=9600, bits=8, parity=None, stop=1, tx=None, rx=None):',
            '        if tx is None and rx is None:',
            '            return',
            '        self._u = machine.UART(1, baudrate=baudrate, tx=machine.Pin(tx.n), rx=machine.Pin(rx.n))',
            '    def write(self, octets):',
            '        if self._u:',
            '            self._u.write(octets)',
            '    def read(self, n=None):',
            '        return self._u.read(n) if self._u else None',
            '    def any(self):',
            '        return self._u.any() if self._u else 0',
            '',
            'uart = _UartMB()',
            '# <<< pilote compat_microbit',
        ].join('\n');
    }

    // --- LED simple sur une broche ---
    //
    // Aucun pilote ici : une LED se commande directement par la broche, et
    // c'est justement ce qu'il faut montrer a l'eleve. Le code produit est
    // celui qu'on ecrirait a la main.

    Blockly.Blocks['grove_led_etat'] = { init: function() {
        this.appendDummyInput().appendField("[LED] contrôler la LED à")
            .appendField(new Blockly.FieldDropdown([
                ["HAUT (1)", "1"], ["BAS (0)", "0"]
            ]), "ETAT")
            .appendField("sur la broche").appendField(menuBroche(), "BROCHE");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Allume (HAUT) ou éteint (BAS) la LED. Tout ou rien.");
    }};
    P.forBlock['grove_led_etat'] = function(block) {
        importerMicrobit();
        return block.getFieldValue('BROCHE') + '.write_digital(' +
               block.getFieldValue('ETAT') + ')\n';
    };

    Blockly.Blocks['grove_led_luminosite'] = { init: function() {
        this.appendValueInput("NIVEAU").setCheck("Number")
            .appendField("[LED] régler la luminosité à");
        this.appendDummyInput().appendField("sur la broche")
            .appendField(menuBroche(), "BROCHE");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("De 0 (éteinte) à 1023 (au maximum). La broche est " +
                        "pilotée en modulation de largeur d'impulsion.");
    }};
    P.forBlock['grove_led_luminosite'] = function(block) {
        importerMicrobit();
        const niveau = P.valueToCode(block, 'NIVEAU', P.ORDER_NONE) || '1023';
        // Bornage : write_analog leve une exception hors de 0-1023, ce qui
        // arreterait le programme sur la carte sans rien afficher.
        return block.getFieldValue('BROCHE') +
               '.write_analog(max(0, min(1023, ' + niveau + ')))\n';
    };

    /** Enrobe un pilote des marqueurs que le simulateur reconnaît. */
    function pilote(nom, lignes) {
        // Le nom figure dans le marqueur : c'est lui qui sert d'intitule au
        // resume replie de la transcription.
        P.definitions_['grove_' + nom] =
            '# >>> pilote ' + nom + '\n' + lignes.join('\n') + '\n# <<< pilote ' + nom;
    }

    /**
     * Registre des périphériques, créés à la première utilisation.
     *
     * Sans cela, oublier le bloc « définir … » donnait un NameError à
     * l'exécution — invisible tant qu'on n'avait pas lancé le programme, et
     * muet sur la carte. Chaque module a donc un accesseur qui le fabrique au
     * besoin ; le bloc « définir … » ne sert plus qu'à choisir d'autres
     * broches, et devient facultatif.
     *
     * Le registre est un dictionnaire : on peut y écrire depuis une fonction
     * sans avoir à déclarer `global`.
     */
    function piloteRegistre() {
        pilote('objets', [
            '_grove_objets = {}',
            '',
            'def _grove_obj(nom, fabrique):',
            '    if nom not in _grove_objets:',
            '        _grove_objets[nom] = fabrique()',
            '    return _grove_objets[nom]',
        ]);
    }

    // --- Ruban RGB WS2813 (module neopixel intégré au firmware) ---

    function piloteRuban() {
        importerMicrobit();
        importerModule('neopixel');
        piloteRegistre();
        // La luminosité est rangée dans une liste : on peut alors la changer
        // depuis une fonction sans avoir à déclarer `global`.
        pilote('teinte', [
            '_grove_lum = [100]',
            '',
            'def _grove_teinte(couleur):',
            '    f = _grove_lum[0] / 100',
            '    return (int(((couleur >> 16) & 255) * f),',
            '            int(((couleur >> 8) & 255) * f),',
            '            int((couleur & 255) * f))',
            '',
            '# Par defaut : broche P1, 16 LED.',
            'def _grove_ruban():',
            '    return _grove_obj("ruban", lambda: _NeoPixelMB(pin1, 16))',
        ]);
    }

    Blockly.Blocks['grove_ruban_definir'] = { init: function() {
        this.appendDummyInput().appendField("définir le ruban RGB sur")
            .appendField(menuBroche(), "BROCHE")
            .appendField("avec").appendField(new Blockly.FieldNumber(16, 1, 64), "NB")
            .appendField("LED(s)");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Facultatif : sans ce bloc, le ruban est pris sur P1 avec 16 LED.");
    }};
    P.forBlock['grove_ruban_definir'] = function(block) {
        piloteRuban();
        return '_grove_objets["ruban"] = _NeoPixelMB(' + block.getFieldValue('BROCHE') +
               ', ' + block.getFieldValue('NB') + ')\n';
    };

    Blockly.Blocks['grove_ruban_couleur'] = { init: function() {
        this.appendDummyInput().appendField("colorer tout le ruban en")
            .appendField(menuCouleur(), "COULEUR");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_ruban_couleur'] = function(block) {
        piloteRuban();
        return '_grove_ruban().fill(_grove_teinte(' + block.getFieldValue('COULEUR') + '))\n_grove_ruban().show()\n';
    };

    Blockly.Blocks['grove_ruban_effacer'] = { init: function() {
        this.appendDummyInput().appendField("éteindre le ruban");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_ruban_effacer'] = function(block) {
        piloteRuban();
        return '_grove_ruban().clear()\n';
    };

    Blockly.Blocks['grove_ruban_couleur_index'] = { init: function() {
        this.appendValueInput("INDEX").setCheck("Number").appendField("colorer la LED n°");
        this.appendDummyInput().appendField("en").appendField(menuCouleur(), "COULEUR");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_ruban_couleur_index'] = function(block) {
        piloteRuban();
        const index = P.valueToCode(block, 'INDEX', P.ORDER_NONE) || '0';
        return '_grove_ruban()[' + index + '] = _grove_teinte(' + block.getFieldValue('COULEUR') + ')\n_grove_ruban().show()\n';
    };

    Blockly.Blocks['grove_ruban_effacer_index'] = { init: function() {
        this.appendValueInput("INDEX").setCheck("Number").appendField("éteindre la LED n°");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_ruban_effacer_index'] = function(block) {
        piloteRuban();
        const index = P.valueToCode(block, 'INDEX', P.ORDER_NONE) || '0';
        return '_grove_ruban()[' + index + '] = (0, 0, 0)\n_grove_ruban().show()\n';
    };

    // Composante verte des couleurs R V B : « G » en anglais (pas de cle « V » dans le dictionnaire : la serigraphie
    // « V » des cartes, dans le montage, ne doit pas changer).
    const VERT_RGB = window.LANGUE === 'en' ? 'G' : 'V';
    Blockly.Blocks['grove_ruban_perso'] = { init: function() {
        this.appendDummyInput().appendField("colorer tout le ruban en R");
        this.appendValueInput("R").setCheck("Number");
        this.appendValueInput("V").setCheck("Number").appendField(VERT_RGB);
        this.appendValueInput("B").setCheck("Number").appendField("B");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_ruban_perso'] = function(block) {
        piloteRuban();
        const r = P.valueToCode(block, 'R', P.ORDER_NONE) || '0';
        const v = P.valueToCode(block, 'V', P.ORDER_NONE) || '0';
        const b = P.valueToCode(block, 'B', P.ORDER_NONE) || '0';
        return '_grove_ruban().fill(_grove_teinte(((' + r + ') << 16) + ((' + v + ') << 8) + (' + b + ')))\n_grove_ruban().show()\n';
    };

    Blockly.Blocks['grove_ruban_perso_index'] = { init: function() {
        this.appendValueInput("INDEX").setCheck("Number").appendField("colorer la LED n°");
        this.appendValueInput("R").setCheck("Number").appendField("en R");
        this.appendValueInput("V").setCheck("Number").appendField(VERT_RGB);
        this.appendValueInput("B").setCheck("Number").appendField("B");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_ruban_perso_index'] = function(block) {
        piloteRuban();
        const index = P.valueToCode(block, 'INDEX', P.ORDER_NONE) || '0';
        const r = P.valueToCode(block, 'R', P.ORDER_NONE) || '0';
        const v = P.valueToCode(block, 'V', P.ORDER_NONE) || '0';
        const b = P.valueToCode(block, 'B', P.ORDER_NONE) || '0';
        return '_grove_ruban()[' + index + '] = _grove_teinte(((' + r + ') << 16) + ((' + v + ') << 8) + (' + b + '))\n_grove_ruban().show()\n';
    };

    Blockly.Blocks['grove_ruban_luminosite'] = { init: function() {
        this.appendValueInput("NIVEAU").setCheck("Number").appendField("luminosité du ruban à");
        this.appendDummyInput().appendField("%");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Le module neopixel n'a pas de réglage de luminosité : les couleurs sont atténuées avant envoi.");
    }};
    P.forBlock['grove_ruban_luminosite'] = function(block) {
        piloteRuban();
        const niveau = P.valueToCode(block, 'NIVEAU', P.ORDER_NONE) || '100';
        return '_grove_lum[0] = max(0, min(100, ' + niveau + '))\n';
    };

    // --- Afficheur 4 digits (TM1637, protocole 2 fils) ---

    function piloteAfficheur() {
        importerMicrobit();
        piloteRegistre();
        pilote('tm1637', [
            '_TM_SEG = (0x3F, 0x06, 0x5B, 0x4F, 0x66, 0x6D, 0x7D, 0x07, 0x7F, 0x6F)',
            '',
            'class _Afficheur4:',
            '    def __init__(self, clk, dio):',
            '        self.clk = clk',
            '        self.dio = dio',
            '        self.lum = 7',
            '        self.pts = False',
            '        self.tampon = [0, 0, 0, 0]',
            '',
            '    def _debut(self):',
            '        self.dio.write_digital(1)',
            '        self.clk.write_digital(1)',
            '        self.dio.write_digital(0)',
            '        self.clk.write_digital(0)',
            '',
            '    def _fin(self):',
            '        self.clk.write_digital(0)',
            '        self.dio.write_digital(0)',
            '        self.clk.write_digital(1)',
            '        self.dio.write_digital(1)',
            '',
            '    def _octet(self, valeur):',
            '        for i in range(8):',
            '            self.clk.write_digital(0)',
            '            self.dio.write_digital((valeur >> i) & 1)',
            '            self.clk.write_digital(1)',
            '        # neuvieme front : acquittement de l afficheur',
            '        self.clk.write_digital(0)',
            '        self.dio.write_digital(1)',
            '        self.clk.write_digital(1)',
            '        self.clk.write_digital(0)',
            '',
            '    def _envoyer(self):',
            '        self._debut(); self._octet(0x40); self._fin()',
            '        self._debut(); self._octet(0xC0)',
            '        for i in range(4):',
            '            v = self.tampon[i]',
            '            if i == 1 and self.pts:',
            '                v = v | 0x80',
            '            self._octet(v)',
            '        self._fin()',
            '        self._debut(); self._octet(0x88 | (self.lum & 7)); self._fin()',
            '',
            '    def effacer(self):',
            '        self.tampon = [0, 0, 0, 0]',
            '        self._envoyer()',
            '',
            '    def chiffre(self, position, valeur):',
            '        position = max(0, min(3, int(position)))',
            '        valeur = int(valeur)',
            '        self.tampon[position] = _TM_SEG[valeur % 10] if 0 <= valeur <= 9 else 0',
            '        self._envoyer()',
            '',
            '    def nombre(self, valeur):',
            '        valeur = int(valeur)',
            '        negatif = valeur < 0',
            '        valeur = abs(valeur) % 10000',
            '        for i in range(3, -1, -1):',
            '            self.tampon[i] = _TM_SEG[valeur % 10]',
            '            valeur = valeur // 10',
            '        if negatif:',
            '            self.tampon[0] = 0x40',
            '        self._envoyer()',
            '',
            '    def points(self, actif):',
            '        self.pts = bool(actif)',
            '        self._envoyer()',
            '',
            '    def luminosite(self, niveau):',
            '        self.lum = max(0, min(7, int(niveau)))',
            '        self._envoyer()',
            '',
            '# Par defaut : CLK sur P0, DIO sur P1.',
            'def _grove_afficheur():',
            '    return _grove_obj("afficheur", lambda: _Afficheur4(pin0, pin1))',
        ]);
    }

    Blockly.Blocks['grove_4d_definir'] = { init: function() {
        this.appendDummyInput().appendField("définir l'afficheur 4 digits : CLK")
            .appendField(menuBroche(), "CLK")
            .appendField("DIO").appendField(menuBroche(), "DIO");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Facultatif : sans ce bloc, CLK est pris sur P0 et DIO sur P1.");
    }};
    P.forBlock['grove_4d_definir'] = function(block) {
        piloteAfficheur();
        return '_grove_objets["afficheur"] = _Afficheur4(' + block.getFieldValue('CLK') +
               ', ' + block.getFieldValue('DIO') + ')\n';
    };

    Blockly.Blocks['grove_4d_nombre'] = { init: function() {
        this.appendValueInput("VALEUR").setCheck("Number").appendField("afficher le nombre");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_4d_nombre'] = function(block) {
        piloteAfficheur();
        return '_grove_afficheur().nombre(' + (P.valueToCode(block, 'VALEUR', P.ORDER_NONE) || '0') + ')\n';
    };

    Blockly.Blocks['grove_4d_chiffre'] = { init: function() {
        this.appendValueInput("VALEUR").setCheck("Number").appendField("afficher le chiffre");
        this.appendValueInput("POSITION").setCheck("Number").appendField("à la position");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_4d_chiffre'] = function(block) {
        piloteAfficheur();
        const valeur = P.valueToCode(block, 'VALEUR', P.ORDER_NONE) || '0';
        const position = P.valueToCode(block, 'POSITION', P.ORDER_NONE) || '0';
        return '_grove_afficheur().chiffre(' + position + ', ' + valeur + ')\n';
    };

    Blockly.Blocks['grove_4d_points'] = { init: function() {
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([
            ["allumer", "True"], ["éteindre", "False"]
        ]), "ETAT").appendField("les deux points");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_4d_points'] = function(block) {
        piloteAfficheur();
        return '_grove_afficheur().points(' + block.getFieldValue('ETAT') + ')\n';
    };

    Blockly.Blocks['grove_4d_luminosite'] = { init: function() {
        this.appendValueInput("NIVEAU").setCheck("Number").appendField("luminosité de l'afficheur à");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("De 0 (le plus faible) à 7 (le plus fort).");
    }};
    P.forBlock['grove_4d_luminosite'] = function(block) {
        piloteAfficheur();
        return '_grove_afficheur().luminosite(' + (P.valueToCode(block, 'NIVEAU', P.ORDER_NONE) || '7') + ')\n';
    };

    Blockly.Blocks['grove_4d_effacer'] = { init: function() {
        this.appendDummyInput().appendField("effacer l'afficheur");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_4d_effacer'] = function(block) {
        piloteAfficheur();
        return '_grove_afficheur().effacer()\n';
    };

    // --- Télémètre à ultrasons (un seul fil, déclenchement puis écho) ---

    function piloteUltrason() {
        importerMicrobit();
        importerModule('machine');
        importerModule('time');
        pilote('ultrason', [
            'def _grove_echo_us(broche):',
            '    broche.write_digital(0)',
            '    time.sleep_us(2)',
            '    broche.write_digital(1)',
            '    time.sleep_us(10)',
            '    broche.write_digital(0)',
            '    broche.set_pull(broche.NO_PULL)',
            '    # 30 ms de patience : au-dela, plus rien ne revient (~5 m)',
            '    return machine.time_pulse_us(machine.Pin(broche.n, machine.Pin.IN), 1, 30000)',
            '',
            'def _grove_distance_cm(broche):',
            '    duree = _grove_echo_us(broche)',
            '    return 0 if duree < 0 else duree // 58',
            '',
            'def _grove_distance_pouces(broche):',
            '    duree = _grove_echo_us(broche)',
            '    return 0 if duree < 0 else duree // 148',
        ]);
    }

    Blockly.Blocks['grove_ultrason_cm'] = { init: function() {
        this.appendDummyInput().appendField("distance (cm) sur").appendField(menuBroche(), "BROCHE");
        this.setOutput(true, "Number");
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_ultrason_cm'] = function(block) {
        piloteUltrason();
        return ['_grove_distance_cm(' + block.getFieldValue('BROCHE') + ')', P.ORDER_FUNCTION_CALL];
    };

    Blockly.Blocks['grove_ultrason_pouces'] = { init: function() {
        this.appendDummyInput().appendField("distance (pouces) sur").appendField(menuBroche(), "BROCHE");
        this.setOutput(true, "Number");
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_ultrason_pouces'] = function(block) {
        piloteUltrason();
        return ['_grove_distance_pouces(' + block.getFieldValue('BROCHE') + ')', P.ORDER_FUNCTION_CALL];
    };

    // --- Joystick (deux axes analogiques, appui = axe X au plancher) ---

    function piloteJoystick() {
        importerMicrobit();
        pilote('joystick', [
            'def _grove_joystick(bx, by, direction):',
            '    x = bx.read_analog()',
            '    y = by.read_analog()',
            '    if direction == "gauche":',
            '        return x < 350',
            '    if direction == "droite":',
            '        return x > 700',
            '    if direction == "bas":',
            '        return y < 350',
            '    if direction == "haut":',
            '        return y > 700',
            '    return 350 <= x <= 700 and 350 <= y <= 700',
        ]);
    }

    Blockly.Blocks['grove_joystick_valeur'] = { init: function() {
        this.appendDummyInput().appendField("valeur du joystick sur").appendField(menuBroche(), "BROCHE");
        this.setOutput(true, "Number");
        this.setColour(COULEUR_GROVE);
        this.setTooltip("De 0 à 1023. Un axe par broche.");
    }};
    P.forBlock['grove_joystick_valeur'] = function(block) {
        importerMicrobit();
        return [block.getFieldValue('BROCHE') + '.read_analog()', P.ORDER_FUNCTION_CALL];
    };

    Blockly.Blocks['grove_joystick_direction'] = { init: function() {
        this.appendDummyInput().appendField("joystick X").appendField(menuBroche(), "X")
            .appendField("Y").appendField(menuBroche(), "Y")
            .appendField("vers").appendField(new Blockly.FieldDropdown([
                ["le haut", "haut"], ["le bas", "bas"],
                ["la gauche", "gauche"], ["la droite", "droite"], ["le centre", "centre"]
            ]), "DIRECTION");
        this.setOutput(true, "Boolean");
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_joystick_direction'] = function(block) {
        piloteJoystick();
        return ['_grove_joystick(' + block.getFieldValue('X') + ', ' + block.getFieldValue('Y') +
                ', "' + block.getFieldValue('DIRECTION') + '")', P.ORDER_FUNCTION_CALL];
    };

    Blockly.Blocks['grove_joystick_bouton'] = { init: function() {
        this.appendDummyInput().appendField("bouton du joystick sur")
            .appendField(menuBroche(), "BROCHE").appendField("pressé");
        this.setOutput(true, "Boolean");
        this.setColour(COULEUR_GROVE);
        this.setTooltip("L'appui sur le manche tire l'axe X presque à zéro.");
    }};
    P.forBlock['grove_joystick_bouton'] = function(block) {
        importerMicrobit();
        return ['(' + block.getFieldValue('BROCHE') + '.read_analog() < 250)', P.ORDER_ATOMIC];
    };

    // --- Potentiometre (Grove Rotary Angle Sensor) : une tension sur une broche analogique ---
    //
    // Le module donne 0 a 3,3 V sur 300° de course : read_analog() rend 0 a 1023.
    // Une fonction a part (et pas read_analog() directement) pour que le simulateur
    // la remplace par son curseur sans la confondre avec le joystick.

    function pilotePotentiometre() {
        importerMicrobit();
        pilote('potentiometre', [
            'def _grove_potentiometre(broche, unite):',
            '    v = broche.read_analog()',
            '    if unite == "angle":',
            '        return round(v * 300 / 1023)',
            '    if unite == "pourcent":',
            '        return round(v * 100 / 1023)',
            '    return v',
        ]);
    }

    const UNITES_POTENTIOMETRE = [
        ["valeur (0 à 1023)", "brut"], ["angle (0 à 300°)", "angle"], ["pourcentage (0 à 100 %)", "pourcent"]
    ];

    Blockly.Blocks['grove_potentiometre'] = { init: function() {
        this.appendDummyInput().appendField("potentiomètre sur").appendField(menuBroche(), "BROCHE")
            .appendField("en").appendField(new Blockly.FieldDropdown(UNITES_POTENTIOMETRE), "UNITE");
        this.setOutput(true, "Number");
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Position du bouton du potentiomètre Grove : valeur brute de 0 à 1023, angle de 0 à 300° " +
                        "ou pourcentage de 0 à 100 %. À brancher sur P0, P1 ou P2 (entrées analogiques).");
    }};
    P.forBlock['grove_potentiometre'] = function(block) {
        pilotePotentiometre();
        return ['_grove_potentiometre(' + block.getFieldValue('BROCHE') + ', "' + block.getFieldValue('UNITE') + '")',
                P.ORDER_FUNCTION_CALL];
    };

    // ======================================================================
    // PREMIER LOT GROVE (oct. 2026) : bouton poussoir, capteur de lumiere,
    // detecteur de mouvement PIR, buzzer, relais, ecran OLED 0,96".
    // ======================================================================
    // Chaque module passe par une fonction de pilote a son nom (_grove_bouton,
    // _grove_relais...) plutot que par read_digital()/write_digital() directs :
    // le simulateur remplace ces fonctions par ses commandes (panneau Grove)
    // sans les confondre avec une LED ou un joystick sur la meme broche.

    // --- Bouton poussoir (Grove Button : niveau haut quand il est enfonce) ---

    function piloteBouton() {
        importerMicrobit();
        pilote('bouton', [
            '_grove_bouton_avant = {}',
            '',
            'def _grove_bouton(broche):',
            '    return broche.read_digital() == 1',
            '',
            '# Vrai une seule fois par appui (front montant) : pour « lorsque le bouton est appuye ».',
            'def _grove_bouton_front(broche):',
            '    etat = broche.read_digital() == 1',
            '    avant = _grove_bouton_avant.get(id(broche), False)',
            '    _grove_bouton_avant[id(broche)] = etat',
            '    return etat and not avant',
        ]);
    }

    Blockly.Blocks['grove_bouton_appuye'] = { init: function() {
        this.appendDummyInput().appendField("bouton poussoir sur").appendField(menuBroche(), "BROCHE")
            .appendField("appuyé");
        this.setOutput(true, "Boolean");
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Vrai tant que le bouton poussoir Grove est enfoncé.");
    }};
    P.forBlock['grove_bouton_appuye'] = function(block) {
        piloteBouton();
        return ['_grove_bouton(' + block.getFieldValue('BROCHE') + ')', P.ORDER_FUNCTION_CALL];
    };

    Blockly.Blocks['grove_bouton_lorsque'] = { init: function() {
        this.appendDummyInput().appendField("lorsque le bouton poussoir sur").appendField(menuBroche(), "BROCHE")
            .appendField("est appuyé");
        this.appendStatementInput("DO").setCheck(null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("S'exécute une fois à chaque appui sur le bouton poussoir Grove.");
    }};
    P.forBlock['grove_bouton_lorsque'] = function(block) {
        piloteBouton();
        return '';   // Galaxia : chapeau traité par genererPython (sondage dans la boucle principale)
    };

    // --- Capteur de lumiere (Grove Light Sensor : tension plus haute quand il y a plus de lumiere) ---

    function piloteLumiere() {
        importerMicrobit();
        pilote('lumiere', [
            'def _grove_lumiere(broche, unite):',
            '    v = broche.read_analog()',
            '    if unite == "pourcent":',
            '        return round(v * 100 / 1023)',
            '    return v',
        ]);
    }

    Blockly.Blocks['grove_lumiere'] = { init: function() {
        this.appendDummyInput().appendField("luminosité sur").appendField(menuBroche(), "BROCHE")
            .appendField("en").appendField(new Blockly.FieldDropdown([
                ["valeur (0 à 1023)", "brut"], ["pourcentage (0 à 100 %)", "pourcent"]
            ]), "UNITE");
        this.setOutput(true, "Number");
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Lumière reçue par le capteur de lumière Grove : plus il y a de lumière, plus la valeur " +
                        "est grande. À brancher sur P0, P1 ou P2 (entrées analogiques).");
    }};
    P.forBlock['grove_lumiere'] = function(block) {
        piloteLumiere();
        return ['_grove_lumiere(' + block.getFieldValue('BROCHE') + ', "' + block.getFieldValue('UNITE') + '")',
                P.ORDER_FUNCTION_CALL];
    };

    // --- Detecteur de mouvement PIR (Grove mini PIR : niveau haut quand un mouvement est vu) ---

    function pilotePir() {
        importerMicrobit();
        pilote('pir', [
            'def _grove_pir(broche):',
            '    return broche.read_digital() == 1',
        ]);
    }

    Blockly.Blocks['grove_pir'] = { init: function() {
        this.appendDummyInput().appendField("mouvement détecté sur").appendField(menuBroche(), "BROCHE");
        this.setOutput(true, "Boolean");
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Vrai quand le détecteur de mouvement PIR Grove voit bouger une personne ou un animal.");
    }};
    P.forBlock['grove_pir'] = function(block) {
        pilotePir();
        return ['_grove_pir(' + block.getFieldValue('BROCHE') + ')', P.ORDER_FUNCTION_CALL];
    };

    // --- Buzzer (Grove Buzzer, actif : il sonne tant que sa broche est au niveau haut) ---

    function piloteBuzzer() {
        importerMicrobit();
        pilote('buzzer', [
            'def _grove_buzzer(broche, etat):',
            '    broche.write_digital(1 if etat else 0)',
            '',
            'def _grove_buzzer_bip(broche, duree):',
            '    broche.write_digital(1)',
            '    sleep(int(duree))',
            '    broche.write_digital(0)',
        ]);
    }

    Blockly.Blocks['grove_buzzer_etat'] = { init: function() {
        this.appendDummyInput().appendField("buzzer sur").appendField(menuBroche(), "BROCHE")
            .appendField(new Blockly.FieldDropdown([["marche", "1"], ["arrêt", "0"]]), "ETAT");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Fait sonner le buzzer Grove (marche) ou le fait taire (arrêt).");
    }};
    P.forBlock['grove_buzzer_etat'] = function(block) {
        piloteBuzzer();
        return '_grove_buzzer(' + block.getFieldValue('BROCHE') + ', ' + block.getFieldValue('ETAT') + ')\n';
    };

    Blockly.Blocks['grove_buzzer_bip'] = { init: function() {
        this.appendValueInput("DUREE").setCheck("Number").appendField("bip du buzzer sur")
            .appendField(menuBroche(), "BROCHE").appendField("pendant");
        this.appendDummyInput().appendField("ms");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Fait sonner le buzzer Grove pendant la durée indiquée (en millisecondes), puis l'arrête.");
    }};
    P.forBlock['grove_buzzer_bip'] = function(block) {
        piloteBuzzer();
        return '_grove_buzzer_bip(' + block.getFieldValue('BROCHE') + ', ' +
               (P.valueToCode(block, 'DUREE', P.ORDER_NONE) || '200') + ')\n';
    };

    // --- Lecteur MP3 Grove v3.0 (puce WT2003S, liaison serie 9600 bauds ; nov. 2026) ---
    //
    // Trames de la bibliotheque Seeed (Seeed_Serial_MP3_Player, WT2003S_Player.cpp) :
    //     7E <longueur> <commande> <parametres...> <somme> EF
    // longueur = nombre d'octets de commande et de parametres + 2 ; somme = longueur + ces octets, sur 8 bits.
    // La micro:bit n'a qu'un uart, relie aussi a l'USB (console, graphique, IA) : il est envoye vers le module le temps
    // d'une trame, puis rendu a l'USB. Les reponses du module sont donc ignorees (etat et volume non lus). 100 ms au
    // moins entre deux ordres, comme la bibliotheque. Port Grove : fil jaune (1re broche) = TX du module, fil blanc
    // (2e broche) = RX du module ; la carte emet donc sur la 2e broche.
    function piloteMp3() {
        importerMicrobit();
        pilote('mp3', [
            '_mp3_vol = 20',
            '_mp3_temps = -1000',
            '',
            'def _mp3_envoyer(rx, tx, octets):',
            '    global _mp3_temps',
            '    attente = 100 - (running_time() - _mp3_temps)',
            '    if attente > 0:',
            '        sleep(attente)',
            '    n = len(octets) + 2',
            '    trame = bytes([0x7E, n] + octets + [(n + sum(octets)) & 0xFF, 0xEF])',
            '    uart.init(9600, tx=tx, rx=rx)',
            '    uart.write(trame)',
            '    sleep(15)',
            '    uart.init(115200)',
            '    _mp3_temps = running_time()',
            '',
            'def _mp3_volume(rx, tx, v):',
            '    global _mp3_vol',
            '    _mp3_vol = max(0, min(31, int(v)))',
            '    _mp3_envoyer(rx, tx, [0xAE, _mp3_vol])',
            '',
            'def _mp3_ordre(rx, tx, ordre):',
            '    if ordre == "volume+":',
            '        _mp3_volume(rx, tx, _mp3_vol + 2)',
            '    elif ordre == "volume-":',
            '        _mp3_volume(rx, tx, _mp3_vol - 2)',
            '    else:',
            '        _mp3_envoyer(rx, tx, [{"lecture_pause": 0xAA, "stop": 0xAB, "suivant": 0xAC, "precedent": 0xAD}[ordre]])',
            '',
            'def _mp3_piste(rx, tx, n):',
            '    n = max(1, int(n))',
            '    _mp3_envoyer(rx, tx, [0xA2, (n >> 8) & 0xFF, n & 0xFF])',
            '',
            'def _mp3_mode(rx, tx, mode):',
            '    _mp3_envoyer(rx, tx, [0xAF, int(mode)])',
        ]);
    }
    const debutMp3 = (bloc, texte) => bloc.appendField("lecteur MP3 sur")
        .appendField(new Blockly.FieldDropdown(PORTS_GROVE), "PORT").appendField(texte);
    const portMp3 = block => block.getFieldValue('PORT');   // « pin0, pin14 » : rx (fil jaune), tx (fil blanc)

    Blockly.Blocks['grove_mp3_ordre'] = { init: function() {
        debutMp3(this.appendDummyInput(), ":").appendField(new Blockly.FieldDropdown([
            ["Lecture / Pause", "lecture_pause"], ["Stop", "stop"], ["Suivant", "suivant"], ["Précédent", "precedent"],
            ["Volume +", "volume+"], ["Volume −", "volume-"]]), "ORDRE");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Commande le lecteur MP3 Grove (v3.0) : « Lecture / Pause » met en pause ou relance, « Stop » " +
                        "arrête, « Suivant » et « Précédent » changent de piste, « Volume + » et « Volume − » changent le volume.");
    }};
    P.forBlock['grove_mp3_ordre'] = function(block) {
        piloteMp3();
        return '_mp3_ordre(' + portMp3(block) + ', "' + block.getFieldValue('ORDRE') + '")\n';
    };

    Blockly.Blocks['grove_mp3_piste'] = { init: function() {
        debutMp3(this.appendValueInput("PISTE").setCheck("Number"), ": jouer la piste n°");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Joue la piste choisie de la carte microSD : 1 pour le premier fichier MP3 copié à la racine " +
                        "de la carte, 2 pour le deuxième, etc.");
    }};
    P.forBlock['grove_mp3_piste'] = function(block) {
        piloteMp3();
        return '_mp3_piste(' + portMp3(block) + ', ' + (P.valueToCode(block, 'PISTE', P.ORDER_NONE) || '1') + ')\n';
    };

    Blockly.Blocks['grove_mp3_volume'] = { init: function() {
        debutMp3(this.appendValueInput("VOLUME").setCheck("Number"), ": régler le volume à");
        this.appendDummyInput().appendField("(0 à 31)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Règle le volume du lecteur MP3, de 0 (muet) à 31 (le plus fort).");
    }};
    P.forBlock['grove_mp3_volume'] = function(block) {
        piloteMp3();
        return '_mp3_volume(' + portMp3(block) + ', ' + (P.valueToCode(block, 'VOLUME', P.ORDER_NONE) || '20') + ')\n';
    };

    Blockly.Blocks['grove_mp3_mode'] = { init: function() {
        debutMp3(this.appendDummyInput(), ": mode de lecture").appendField(new Blockly.FieldDropdown([
            ["une fois", "0"], ["répéter la piste", "1"], ["tout répéter", "2"], ["aléatoire", "3"]]), "MODE");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Choisit ce que fait le lecteur MP3 à la fin d'une piste : s'arrêter (une fois), rejouer la " +
                        "même piste, jouer toutes les pistes en boucle, ou les jouer au hasard.");
    }};
    P.forBlock['grove_mp3_mode'] = function(block) {
        piloteMp3();
        return '_mp3_mode(' + portMp3(block) + ', ' + block.getFieldValue('MODE') + ')\n';
    };

    // --- Relais (Grove Relay : contact ferme tant que la broche est au niveau haut) ---

    function piloteRelais() {
        importerMicrobit();
        pilote('relais', [
            'def _grove_relais(broche, etat):',
            '    broche.write_digital(1 if etat else 0)',
        ]);
    }

    Blockly.Blocks['grove_relais'] = { init: function() {
        this.appendDummyInput().appendField("relais sur").appendField(menuBroche(), "BROCHE")
            .appendField(new Blockly.FieldDropdown([["fermé (marche)", "1"], ["ouvert (arrêt)", "0"]]), "ETAT");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Ferme le contact du relais Grove (l'appareil branché dessus fonctionne) ou l'ouvre (arrêt).");
    }};
    P.forBlock['grove_relais'] = function(block) {
        piloteRelais();
        return '_grove_relais(' + block.getFieldValue('BROCHE') + ', ' + block.getFieldValue('ETAT') + ')\n';
    };

    // --- Ecran OLED 0,96" 128x64 (Grove OLED Display 0.96", SSD1315 / SSD1306, I2C 0x3C) ---
    //
    // Mode texte, sans memoire d'image (la carte V1 n'a que 16 Ko) : chaque caractere est
    // ecrit directement dans l'ecran, 21 colonnes de 6 points sur 8 lignes de 8 points.
    // Police 5x7 classique (ASCII 32 a 126), la meme que le simulateur dessine (POLICE_OLED).
    // Les accents courants sont ramenes a la lettre simple, le reste devient « ? ».

    const POLICE_OLED = [
        0x00,0x00,0x00,0x00,0x00, 0x00,0x00,0x5F,0x00,0x00, 0x00,0x07,0x00,0x07,0x00, 0x14,0x7F,0x14,0x7F,0x14,
        0x24,0x2A,0x7F,0x2A,0x12, 0x23,0x13,0x08,0x64,0x62, 0x36,0x49,0x56,0x20,0x50, 0x00,0x05,0x03,0x00,0x00,
        0x00,0x1C,0x22,0x41,0x00, 0x00,0x41,0x22,0x1C,0x00, 0x14,0x08,0x3E,0x08,0x14, 0x08,0x08,0x3E,0x08,0x08,
        0x00,0x50,0x30,0x00,0x00, 0x08,0x08,0x08,0x08,0x08, 0x00,0x60,0x60,0x00,0x00, 0x20,0x10,0x08,0x04,0x02,
        0x3E,0x51,0x49,0x45,0x3E, 0x00,0x42,0x7F,0x40,0x00, 0x42,0x61,0x51,0x49,0x46, 0x21,0x41,0x45,0x4B,0x31,
        0x18,0x14,0x12,0x7F,0x10, 0x27,0x45,0x45,0x45,0x39, 0x3C,0x4A,0x49,0x49,0x30, 0x01,0x71,0x09,0x05,0x03,
        0x36,0x49,0x49,0x49,0x36, 0x06,0x49,0x49,0x29,0x1E, 0x00,0x36,0x36,0x00,0x00, 0x00,0x56,0x36,0x00,0x00,
        0x08,0x14,0x22,0x41,0x00, 0x14,0x14,0x14,0x14,0x14, 0x00,0x41,0x22,0x14,0x08, 0x02,0x01,0x51,0x09,0x06,
        0x32,0x49,0x79,0x41,0x3E, 0x7E,0x11,0x11,0x11,0x7E, 0x7F,0x49,0x49,0x49,0x36, 0x3E,0x41,0x41,0x41,0x22,
        0x7F,0x41,0x41,0x22,0x1C, 0x7F,0x49,0x49,0x49,0x41, 0x7F,0x09,0x09,0x09,0x01, 0x3E,0x41,0x49,0x49,0x7A,
        0x7F,0x08,0x08,0x08,0x7F, 0x00,0x41,0x7F,0x41,0x00, 0x20,0x40,0x41,0x3F,0x01, 0x7F,0x08,0x14,0x22,0x41,
        0x7F,0x40,0x40,0x40,0x40, 0x7F,0x02,0x0C,0x02,0x7F, 0x7F,0x04,0x08,0x10,0x7F, 0x3E,0x41,0x41,0x41,0x3E,
        0x7F,0x09,0x09,0x09,0x06, 0x3E,0x41,0x51,0x21,0x5E, 0x7F,0x09,0x19,0x29,0x46, 0x46,0x49,0x49,0x49,0x31,
        0x01,0x01,0x7F,0x01,0x01, 0x3F,0x40,0x40,0x40,0x3F, 0x1F,0x20,0x40,0x20,0x1F, 0x3F,0x40,0x38,0x40,0x3F,
        0x63,0x14,0x08,0x14,0x63, 0x07,0x08,0x70,0x08,0x07, 0x61,0x51,0x49,0x45,0x43, 0x00,0x7F,0x41,0x41,0x00,
        0x02,0x04,0x08,0x10,0x20, 0x00,0x41,0x41,0x7F,0x00, 0x04,0x02,0x01,0x02,0x04, 0x40,0x40,0x40,0x40,0x40,
        0x00,0x01,0x02,0x04,0x00, 0x20,0x54,0x54,0x54,0x78, 0x7F,0x48,0x44,0x44,0x38, 0x38,0x44,0x44,0x44,0x20,
        0x38,0x44,0x44,0x48,0x7F, 0x38,0x54,0x54,0x54,0x18, 0x08,0x7E,0x09,0x01,0x02, 0x0C,0x52,0x52,0x52,0x3E,
        0x7F,0x08,0x04,0x04,0x78, 0x00,0x44,0x7D,0x40,0x00, 0x20,0x40,0x44,0x3D,0x00, 0x7F,0x10,0x28,0x44,0x00,
        0x00,0x41,0x7F,0x40,0x00, 0x7C,0x04,0x18,0x04,0x78, 0x7C,0x08,0x04,0x04,0x78, 0x38,0x44,0x44,0x44,0x38,
        0x7C,0x14,0x14,0x14,0x08, 0x08,0x14,0x14,0x18,0x7C, 0x7C,0x08,0x04,0x04,0x08, 0x48,0x54,0x54,0x54,0x20,
        0x04,0x3F,0x44,0x40,0x20, 0x3C,0x40,0x40,0x20,0x7C, 0x1C,0x20,0x40,0x20,0x1C, 0x3C,0x40,0x30,0x40,0x3C,
        0x44,0x28,0x10,0x28,0x44, 0x0C,0x50,0x50,0x50,0x3C, 0x44,0x64,0x54,0x4C,0x44, 0x00,0x08,0x36,0x41,0x00,
        0x00,0x00,0x7F,0x00,0x00, 0x00,0x41,0x36,0x08,0x00, 0x10,0x08,0x08,0x10,0x08,
    ];
    window.POLICE_OLED = POLICE_OLED;
    // Accents courants -> lettre simple (meme table dans le pilote et dans le simulateur).
    const OLED_ACCENTS = 'àâäéèêëîïôöùûüçÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ';
    const OLED_SANS_ACCENTS = 'aaaeeeeiioouuucAAAEEEEIIOOUUUC';
    window.oledAscii = function (texte) {
        return Array.from(String(texte)).map(c => {
            const i = OLED_ACCENTS.indexOf(c);
            if (i >= 0) c = OLED_SANS_ACCENTS[i];
            const o = c.charCodeAt(0);
            return o >= 32 && o <= 126 ? c : '?';
        }).join('');
    };

    function piloteOled() {
        importerMicrobit();
        piloteRegistre();
        const octets = POLICE_OLED.map(o => '\\x' + o.toString(16).padStart(2, '0')).join('');
        const lignesPolice = [];
        for (let i = 0; i < octets.length; i += 80) lignesPolice.push("    b'" + octets.slice(i, i + 80) + "'");
        pilote('oled', [
            '_OLED_POLICE = (',
            ...lignesPolice,
            ')',
            '_OLED_ACCENTS = "' + OLED_ACCENTS + '"',
            '_OLED_SANS = "' + OLED_SANS_ACCENTS + '"',
            '',
            'def _oled_ascii(texte):',
            '    r = ""',
            '    for c in texte:',
            '        i = _OLED_ACCENTS.find(c)',
            '        if i >= 0:',
            '            c = _OLED_SANS[i]',
            '        r += c if 32 <= ord(c) <= 126 else "?"',
            '    return r',
            '',
            'class _EcranOLED:',
            '    ADR = 0x3C',
            '',
            '    def __init__(self):',
            '        i2c.init()',
            '        for c in (0xAE, 0xD5, 0x80, 0xA8, 0x3F, 0xD3, 0x00, 0x40, 0x8D, 0x14, 0x20, 0x00,',
            '                  0xA1, 0xC8, 0xDA, 0x12, 0x81, 0xCF, 0xD9, 0xF1, 0xDB, 0x40, 0xA4, 0xA6, 0xAF):',
            '            self._commande(c)',
            '        self.effacer()',
            '',
            '    def _commande(self, valeur):',
            '        i2c.write(self.ADR, bytes([0x00, valeur]))',
            '',
            '    def _zone(self, x0, x1, page0, page1):',
            '        for c in (0x21, x0, x1, 0x22, page0, page1):',
            '            self._commande(c)',
            '',
            '    def effacer(self):',
            '        self._zone(0, 127, 0, 7)',
            '        vide = bytearray(17)',
            '        vide[0] = 0x40',
            '        for i in range(64):',
            '            i2c.write(self.ADR, vide)',
            '',
            '    def texte(self, message, x, y):',
            '        x = max(0, min(20, int(x)))',
            '        y = max(0, min(7, int(y)))',
            '        s = _oled_ascii(str(message))[:21 - x]',
            '        if not s:',
            '            return',
            '        self._zone(x * 6, x * 6 + len(s) * 6 - 1, y, y)',
            '        d = bytearray(1 + 6 * len(s))',
            '        d[0] = 0x40',
            '        for i in range(len(s)):',
            '            o = (ord(s[i]) - 32) * 5',
            '            for k in range(5):',
            '                d[1 + 6 * i + k] = _OLED_POLICE[o + k]',
            '        i2c.write(self.ADR, d)',
            '',
            'def _grove_oled():',
            '    return _grove_obj("oled", _EcranOLED)',
        ]);
    }

    Blockly.Blocks['grove_oled_init'] = { init: function() {
        this.appendDummyInput().appendField("initialiser l'écran OLED 0,96\"");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Adresse I²C 0x3C. Facultatif : l'écran s'initialise à la première utilisation.");
    }};
    P.forBlock['grove_oled_init'] = function(block) {
        piloteOled();
        return '_grove_objets["oled"] = _EcranOLED()\n';
    };

    Blockly.Blocks['grove_oled_texte'] = { init: function() {
        this.appendValueInput("TEXTE").appendField("OLED : afficher");
        this.appendValueInput("X").setCheck("Number").appendField("en colonne");
        this.appendValueInput("Y").setCheck("Number").appendField("ligne");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Colonne de 0 à 20, ligne de 0 à 7 (21 caractères sur 8 lignes).");
    }};
    P.forBlock['grove_oled_texte'] = function(block) {
        piloteOled();
        const x = P.valueToCode(block, 'X', P.ORDER_NONE) || '0';
        const y = P.valueToCode(block, 'Y', P.ORDER_NONE) || '0';
        return '_grove_oled().texte(' + versTexte(block, 'TEXTE') + ', ' + x + ', ' + y + ')\n';
    };

    Blockly.Blocks['grove_oled_effacer'] = { init: function() {
        this.appendDummyInput().appendField("OLED : effacer l'écran");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_oled_effacer'] = function(block) {
        piloteOled();
        return '_grove_oled().effacer()\n';
    };

    // ======================================================================
    // DEUXIEME LOT GROVE (oct. 2026) : barre de LED, BMP280, SGP30, horloge
    // temps reel, pilote 16 servos. Meme principe que le premier lot : chaque
    // module passe par une classe ou une fonction de pilote a son nom, que le
    // simulateur remplace par ses commandes (index.html).
    // ======================================================================

    // Ports Grove a deux broches de la Galaxia : broche jaune / broche blanche (Grove 2 = P7 / P6, propose en premier : le port Grove 1,
    // P19 / P20, porte le bus I2C),
    // et paires de broches pour un module relie par cordon Grove vers pinces.
    const PORTS_GROVE = [
        ["Grove 2 (P7 / P6)", "pin7, pin6"], ["Grove 1 (P19 / P20)", "pin19, pin20"],
        ["P0 / P1", "pin0, pin1"], ["P1 / P2", "pin1, pin2"], ["P13 / P14", "pin13, pin14"], ["P15 / P16", "pin15, pin16"]
    ];

    // --- Barre de 10 LED (Grove LED Bar v2.0, puce MY9221, liaison donnees + horloge) ---
    //
    // Protocole repris de la bibliotheque Seeed (Grove_LED_Bar) : 16 bits de commande (0), puis 16 bits par
    // sortie (10 LED + 2 inutilisees), l'horloge CHANGE d'etat a chaque bit ; verrouillage par 4 impulsions
    // sur la ligne de donnees apres un temps au repos. Broche jaune = donnees (DI), blanche = horloge (DCKI).

    function piloteBarreLed() {
        importerMicrobit();
        piloteRegistre();
        pilote('barreled', [
            'class _BarreLED:',
            '    def __init__(self, donnee, horloge):',
            '        self.d = donnee',
            '        self.h = horloge',
            '        self.etat_h = 0',
            '        self.h.write_digital(0)',
            '        self.leds = [0] * 10',
            '        self._afficher()',
            '',
            '    def _envoyer(self, valeur):',
            '        for i in range(16):',
            '            self.d.write_digital((valeur >> (15 - i)) & 1)',
            '            self.etat_h = 1 - self.etat_h',
            '            self.h.write_digital(self.etat_h)',
            '',
            '    def _afficher(self):',
            '        self._envoyer(0)',
            '        for i in range(10):',
            '            self._envoyer(0xFF if self.leds[i] else 0)',
            '        self._envoyer(0)',
            '        self._envoyer(0)',
            '        self.d.write_digital(0)',
            '        sleep(1)',
            '        for i in range(4):',
            '            self.d.write_digital(1)',
            '            self.d.write_digital(0)',
            '',
            '    def niveau(self, n):',
            '        n = max(0, min(10, int(n)))',
            '        self.leds = [1 if i < n else 0 for i in range(10)]',
            '        self._afficher()',
            '',
            '    def led(self, numero, etat):',
            '        numero = int(numero)',
            '        if 1 <= numero <= 10:',
            '            self.leds[numero - 1] = 1 if etat else 0',
            '            self._afficher()',
            '',
            'def _grove_barre(donnee, horloge):',
            '    return _grove_obj("barre" + str(id(donnee)), lambda: _BarreLED(donnee, horloge))',
        ]);
    }

    Blockly.Blocks['grove_barre_niveau'] = { init: function() {
        this.appendValueInput("NIVEAU").setCheck("Number").appendField("barre de LED sur")
            .appendField(new Blockly.FieldDropdown(PORTS_GROVE), "PORT").appendField("niveau");
        this.appendDummyInput().appendField("(0 à 10)");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Allume les LED de la barre de 1 jusqu'au niveau indiqué (0 : toutes éteintes, 10 : toutes allumées).");
    }};
    P.forBlock['grove_barre_niveau'] = function(block) {
        piloteBarreLed();
        return '_grove_barre(' + block.getFieldValue('PORT') + ').niveau(' +
               (P.valueToCode(block, 'NIVEAU', P.ORDER_NONE) || '0') + ')\n';
    };

    Blockly.Blocks['grove_barre_led'] = { init: function() {
        this.appendValueInput("LED").setCheck("Number").appendField("barre de LED sur")
            .appendField(new Blockly.FieldDropdown(PORTS_GROVE), "PORT").appendField("LED n°");
        this.appendDummyInput().appendField(new Blockly.FieldDropdown([["allumée", "1"], ["éteinte", "0"]]), "ETAT");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Allume ou éteint une seule LED de la barre (numéro de 1 à 10).");
    }};
    P.forBlock['grove_barre_led'] = function(block) {
        piloteBarreLed();
        return '_grove_barre(' + block.getFieldValue('PORT') + ').led(' +
               (P.valueToCode(block, 'LED', P.ORDER_NONE) || '1') + ', ' + block.getFieldValue('ETAT') + ')\n';
    };

    // --- Pression et temperature (Grove Barometer BMP280, I2C 0x77) ---
    //
    // Formules de compensation en virgule flottante de la fiche technique Bosch (BMP280, §8.1).

    function piloteBmp280() {
        importerMicrobit();
        piloteRegistre();
        pilote('bmp280', [
            'class _CapteurBMP280:',
            '    ADR = 0x77',
            '',
            '    def __init__(self):',
            '        i2c.init()',
            '        i2c.write(self.ADR, bytes([0x88]))',
            '        c = i2c.read(self.ADR, 24)',
            '        mots = [c[2 * i] | (c[2 * i + 1] << 8) for i in range(12)]',
            '        s = lambda v: v - 65536 if v > 32767 else v',
            '        self.t = [mots[0], s(mots[1]), s(mots[2])]',
            '        self.p = [mots[3]] + [s(v) for v in mots[4:12]]',
            '        i2c.write(self.ADR, bytes([0xF5, 0x00]))',
            '        i2c.write(self.ADR, bytes([0xF4, 0x27]))      # x1 temperature, x1 pression, mode normal',
            '        sleep(10)',
            '',
            '    def _lire(self):',
            '        i2c.write(self.ADR, bytes([0xF7]))',
            '        d = i2c.read(self.ADR, 6)',
            '        adc_p = (d[0] << 12) | (d[1] << 4) | (d[2] >> 4)',
            '        adc_t = (d[3] << 12) | (d[4] << 4) | (d[5] >> 4)',
            '        T1, T2, T3 = self.t',
            '        v1 = (adc_t / 16384 - T1 / 1024) * T2',
            '        v2 = (adc_t / 131072 - T1 / 8192) ** 2 * T3',
            '        fin = v1 + v2',
            '        temperature = fin / 5120',
            '        P1, P2, P3, P4, P5, P6, P7, P8, P9 = self.p',
            '        v1 = fin / 2 - 64000',
            '        v2 = v1 * v1 * P6 / 32768 + v1 * P5 * 2',
            '        v2 = v2 / 4 + P4 * 65536',
            '        v1 = (P3 * v1 * v1 / 524288 + P2 * v1) / 524288',
            '        v1 = (1 + v1 / 32768) * P1',
            '        if v1 == 0:',
            '            return temperature, 0',
            '        p = (1048576 - adc_p - v2 / 4096) * 6250 / v1',
            '        p = p + (P9 * p * p / 2147483648 + p * P8 / 32768 + P7) / 16',
            '        return temperature, p / 100',
            '',
            '    def mesure(self, grandeur):',
            '        temperature, pression = self._lire()',
            '        if grandeur == "temperature":',
            '            return round(temperature, 1)',
            '        if grandeur == "altitude":',
            '            return round(44330 * (1 - (pression / 1013.25) ** (1 / 5.255)), 1)',
            '        return round(pression, 1)',
            '',
            'def _grove_bmp280():',
            '    return _grove_obj("bmp280", _CapteurBMP280)',
        ]);
    }

    Blockly.Blocks['grove_bmp280'] = { init: function() {
        this.appendDummyInput().appendField("BMP280 :").appendField(new Blockly.FieldDropdown([
            ["pression (hPa)", "pression"], ["température (°C)", "temperature"], ["altitude (m)", "altitude"]
        ]), "GRANDEUR");
        this.setOutput(true, "Number");
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Capteur de pression Grove BMP280 (port I²C) : pression de l'air en hectopascals, température en °C, " +
                        "ou altitude estimée en mètres (à partir d'une pression de 1013,25 hPa au niveau de la mer).");
    }};
    P.forBlock['grove_bmp280'] = function(block) {
        piloteBmp280();
        return ['_grove_bmp280().mesure("' + block.getFieldValue('GRANDEUR') + '")', P.ORDER_FUNCTION_CALL];
    };

    // --- Qualite de l'air (Grove VOC and eCO2 Gas Sensor, SGP30, I2C 0x58) ---
    //
    // Commandes Sensirion : 0x2003 demarre l'algorithme, 0x2008 mesure (reponse apres 12 ms : eCO2, CRC, COV, CRC).
    // Les 15 premieres secondes, le capteur rend 400 ppm et 0 ppb (chauffe).

    function piloteSgp30() {
        importerMicrobit();
        piloteRegistre();
        pilote('sgp30', [
            'class _CapteurSGP30:',
            '    ADR = 0x58',
            '',
            '    def __init__(self):',
            '        i2c.init()',
            '        i2c.write(self.ADR, bytes([0x20, 0x03]))',
            '        sleep(10)',
            '',
            '    def mesure(self, grandeur):',
            '        i2c.write(self.ADR, bytes([0x20, 0x08]))',
            '        sleep(12)',
            '        d = i2c.read(self.ADR, 6)',
            '        if grandeur == "cov":',
            '            return (d[3] << 8) | d[4]',
            '        return (d[0] << 8) | d[1]',
            '',
            'def _grove_sgp30():',
            '    return _grove_obj("sgp30", _CapteurSGP30)',
        ]);
    }

    Blockly.Blocks['grove_sgp30'] = { init: function() {
        this.appendDummyInput().appendField("qualité de l'air SGP30 :").appendField(new Blockly.FieldDropdown([
            ["eCO₂ (ppm)", "eco2"], ["COV totaux (ppb)", "cov"]
        ]), "GRANDEUR");
        this.setOutput(true, "Number");
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Capteur de qualité de l'air Grove SGP30 (port I²C) : équivalent CO₂ en ppm ou composés organiques " +
                        "volatils en ppb. Les 15 premières secondes, il rend 400 ppm et 0 ppb (chauffe).");
    }};
    P.forBlock['grove_sgp30'] = function(block) {
        piloteSgp30();
        return ['_grove_sgp30().mesure("' + block.getFieldValue('GRANDEUR') + '")', P.ORDER_FUNCTION_CALL];
    };

    // --- Horloge temps reel (Grove RTC DS1307 ; le DS3231 a les memes registres), I2C 0x68 ---
    //
    // Registres 0 a 6 en BCD : secondes (bit 7 = horloge arretee sur le DS1307), minutes, heures (mode 24 h),
    // jour de la semaine, jour, mois, annee (00 a 99).

    function piloteRtc() {
        importerMicrobit();
        piloteRegistre();
        pilote('rtc', [
            'class _HorlogeRTC:',
            '    ADR = 0x68',
            '',
            '    def __init__(self):',
            '        i2c.init()',
            '',
            '    def regler(self, annee, mois, jour, heure, minute, seconde):',
            '        bcd = lambda v: (int(v) // 10) * 16 + int(v) % 10',
            '        i2c.write(self.ADR, bytes([0, bcd(seconde) & 0x7F, bcd(minute), bcd(heure) & 0x3F, 1,',
            '                                   bcd(jour), bcd(mois), bcd(int(annee) % 100)]))',
            '',
            '    def _lire(self):',
            '        i2c.write(self.ADR, bytes([0]))',
            '        d = i2c.read(self.ADR, 7)',
            '        dec = lambda v: (v >> 4) * 10 + (v & 0x0F)',
            '        return {"seconde": dec(d[0] & 0x7F), "minute": dec(d[1]), "heure": dec(d[2] & 0x3F),',
            '                "jour": dec(d[4]), "mois": dec(d[5] & 0x1F), "annee": 2000 + dec(d[6])}',
            '',
            '    def lire(self, champ):',
            '        return self._lire()[champ]',
            '',
            '    def texte(self):',
            '        t = self._lire()',
            '        deux = lambda v: ("0" + str(v))[-2:]',
            '        return deux(t["heure"]) + ":" + deux(t["minute"]) + ":" + deux(t["seconde"])',
            '',
            'def _grove_rtc():',
            '    return _grove_obj("rtc", _HorlogeRTC)',
        ]);
    }

    Blockly.Blocks['grove_rtc_regler'] = { init: function() {
        this.appendDummyInput().appendField("régler l'horloge au");
        this.appendValueInput("JOUR").setCheck("Number").appendField("jour");
        this.appendValueInput("MOIS").setCheck("Number").appendField("mois");
        this.appendValueInput("ANNEE").setCheck("Number").appendField("année");
        this.appendValueInput("HEURE").setCheck("Number").appendField("à");
        this.appendValueInput("MINUTE").setCheck("Number").appendField("h");
        this.appendValueInput("SECONDE").setCheck("Number").appendField("min");
        this.appendDummyInput().appendField("s");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Met l'horloge temps réel Grove (DS1307 ou DS3231) à la date et à l'heure indiquées. À faire une " +
                        "seule fois : la pile du module garde l'heure, même carte débranchée.");
    }};
    P.forBlock['grove_rtc_regler'] = function(block) {
        piloteRtc();
        const v = (nom, defaut) => P.valueToCode(block, nom, P.ORDER_NONE) || defaut;
        return '_grove_rtc().regler(' + [v('ANNEE', '2026'), v('MOIS', '1'), v('JOUR', '1'), v('HEURE', '0'),
                                        v('MINUTE', '0'), v('SECONDE', '0')].join(', ') + ')\n';
    };

    Blockly.Blocks['grove_rtc_lire'] = { init: function() {
        this.appendDummyInput().appendField("horloge :").appendField(new Blockly.FieldDropdown([
            ["heure", "heure"], ["minute", "minute"], ["seconde", "seconde"],
            ["jour", "jour"], ["mois", "mois"], ["année", "annee"]
        ]), "CHAMP");
        this.setOutput(true, "Number");
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Lit l'heure, la minute, la seconde, le jour, le mois ou l'année de l'horloge temps réel Grove.");
    }};
    P.forBlock['grove_rtc_lire'] = function(block) {
        piloteRtc();
        return ['_grove_rtc().lire("' + block.getFieldValue('CHAMP') + '")', P.ORDER_FUNCTION_CALL];
    };

    Blockly.Blocks['grove_rtc_texte'] = { init: function() {
        this.appendDummyInput().appendField("horloge : heure en texte (hh:mm:ss)");
        this.setOutput(true, "String");
        this.setColour(COULEUR_GROVE);
        this.setTooltip("L'heure de l'horloge temps réel sous forme de texte, par exemple « 08:05:30 ».");
    }};
    P.forBlock['grove_rtc_texte'] = function(block) {
        piloteRtc();
        return ['_grove_rtc().texte()', P.ORDER_FUNCTION_CALL];
    };

    // --- Pilote 16 servos (Grove 16-Channel PWM Driver, PCA9685, I2C 0x7F ; cartes Adafruit et autres : 0x40) ---
    //
    // Frequence 50 Hz : prediviseur 25 MHz / (4096 x 50) - 1 = 121. Impulsion de 500 a 2500 us comme les servos
    // sur broche ; une periode de 20 ms vaut 4096 pas.

    function pilotePca9685() {
        importerMicrobit();
        piloteRegistre();
        pilote('pca9685', [
            'class _PiloteServos:',
            '    def __init__(self, adresse=0x7F):',
            '        self.adr = adresse',
            '        i2c.init()',
            '        self._ecrire(0x00, 0x10)          # veille, pour changer la frequence',
            '        self._ecrire(0xFE, 121)           # 50 Hz',
            '        self._ecrire(0x00, 0x00)',
            '        sleep(5)',
            '        self._ecrire(0x00, 0xA0)          # redemarrage, auto-increment',
            '',
            '    def _ecrire(self, registre, valeur):',
            '        i2c.write(self.adr, bytes([registre, valeur]))',
            '',
            '    def _impulsion(self, voie, microsecondes):',
            '        pas = int(max(500, min(2500, microsecondes)) * 4096 / 20000)',
            '        i2c.write(self.adr, bytes([0x06 + 4 * voie, 0, 0, pas & 0xFF, pas >> 8]))',
            '',
            '    def angle(self, voie, angle):',
            '        voie = max(0, min(15, int(voie)))',
            '        angle = max(0, min(180, int(angle)))',
            '        self._impulsion(voie, 500 + angle * 2000 / 180)',
            '',
            '    def continu(self, voie, vitesse):',
            '        voie = max(0, min(15, int(voie)))',
            '        vitesse = max(-100, min(100, int(vitesse)))',
            '        self._impulsion(voie, 1500 + vitesse * 10)',
            '',
            'def _grove_servos():',
            '    return _grove_obj("pca9685", _PiloteServos)',
        ]);
    }

    Blockly.Blocks['grove_pca_init'] = { init: function() {
        this.appendDummyInput().appendField("initialiser le pilote 16 servos à l'adresse")
            .appendField(new Blockly.FieldDropdown([["0x7F (Grove)", "0x7F"], ["0x40 (autres cartes)", "0x40"]]), "ADRESSE");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Pilote 16 servos PCA9685 (port I²C). Facultatif avec le module Grove (adresse 0x7F) ; " +
                        "indispensable avec une carte à l'adresse 0x40.");
    }};
    P.forBlock['grove_pca_init'] = function(block) {
        pilotePca9685();
        return '_grove_objets["pca9685"] = _PiloteServos(' + block.getFieldValue('ADRESSE') + ')\n';
    };

    Blockly.Blocks['grove_pca_angle'] = { init: function() {
        this.appendValueInput("VOIE").setCheck("Number").appendField("pilote 16 servos : servo n°");
        this.appendValueInput("ANGLE").setCheck("Number").appendField("à");
        this.appendDummyInput().appendField("°");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Place le servomoteur branché sur la voie indiquée (0 à 15) à l'angle voulu (0 à 180°).");
    }};
    P.forBlock['grove_pca_angle'] = function(block) {
        pilotePca9685();
        return '_grove_servos().angle(' + (P.valueToCode(block, 'VOIE', P.ORDER_NONE) || '0') + ', ' +
               (P.valueToCode(block, 'ANGLE', P.ORDER_NONE) || '90') + ')\n';
    };

    Blockly.Blocks['grove_pca_continu'] = { init: function() {
        this.appendValueInput("VOIE").setCheck("Number").appendField("pilote 16 servos : servo continu n°");
        this.appendValueInput("VITESSE").setCheck("Number").appendField("à");
        this.appendDummyInput().appendField("%");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Fait tourner le servomoteur à rotation continue de la voie indiquée (0 à 15), de -100 à 100 % ; 0 = arrêt.");
    }};
    P.forBlock['grove_pca_continu'] = function(block) {
        pilotePca9685();
        return '_grove_servos().continu(' + (P.valueToCode(block, 'VOIE', P.ORDER_NONE) || '0') + ', ' +
               (P.valueToCode(block, 'VITESSE', P.ORDER_NONE) || '0') + ')\n';
    };

    // --- Capteur de gestes PAJ7620 (I2C) ---
    //
    // Table d'initialisation et registres repris de la bibliotheque Seeed
    // (Gesture_PAJ7620, src/paj7620.h) : 50 registres, adresse 0x73, resultats
    // en 0x43 (8 gestes) et 0x44 (le geste « vague »).

    const GESTES_PAJ = [
        ["vers le haut", "haut"], ["vers le bas", "bas"],
        ["vers la gauche", "gauche"], ["vers la droite", "droite"],
        ["vers l'avant", "avant"], ["vers l'arrière", "arriere"],
        ["sens horaire", "horaire"], ["sens antihoraire", "antihoraire"],
        ["vague", "vague"]
    ];

    function piloteGestes() {
        importerMicrobit();
        piloteRegistre();
        pilote('paj7620', [
            '_PAJ_ADR = 0x73',
            '_PAJ_INIT = (',
            '    (0xEF, 0x00), (0x37, 0x07), (0x38, 0x17), (0x39, 0x06), (0x42, 0x01),',
            '    (0x46, 0x2D), (0x47, 0x0F), (0x48, 0x3C), (0x49, 0x00), (0x4A, 0x1E),',
            '    (0x4C, 0x20), (0x51, 0x10), (0x5E, 0x10), (0x60, 0x27), (0x80, 0x42),',
            '    (0x81, 0x44), (0x82, 0x04), (0x8B, 0x01), (0x90, 0x06), (0x95, 0x0A),',
            '    (0x96, 0x0C), (0x97, 0x05), (0x9A, 0x14), (0x9C, 0x3F), (0xA5, 0x19),',
            '    (0xCC, 0x19), (0xCD, 0x0B), (0xCE, 0x13), (0xCF, 0x64), (0xD0, 0x21),',
            '    (0xEF, 0x01), (0x02, 0x0F), (0x03, 0x10), (0x04, 0x02), (0x25, 0x01),',
            '    (0x27, 0x39), (0x28, 0x7F), (0x29, 0x08), (0x3E, 0xFF), (0x5E, 0x3D),',
            '    (0x65, 0x96), (0x67, 0x97), (0x69, 0xCD), (0x6A, 0x01), (0x6D, 0x2C),',
            '    (0x6E, 0x01), (0x72, 0x01), (0x73, 0x35), (0x77, 0x01), (0xEF, 0x00),',
            ')',
            '',
            '# bit 0 a 7 du registre 0x43, puis bit 0 du registre 0x44',
            '_PAJ_NOMS = ("haut", "bas", "gauche", "droite",',
            '             "avant", "arriere", "horaire", "antihoraire")',
            '',
            'class _CapteurGestes:',
            '    def __init__(self):',
            '        i2c.init()',
            '        # Reveil du capteur : la premiere lecture echoue souvent.',
            '        try:',
            '            i2c.write(_PAJ_ADR, bytes([0x00]))',
            '            i2c.read(_PAJ_ADR, 1)',
            '        except OSError:',
            '            pass',
            '        sleep(5)',
            '        for registre, valeur in _PAJ_INIT:',
            '            i2c.write(_PAJ_ADR, bytes([registre, valeur]))',
            '',
            '    def lire(self):',
            '        try:',
            '            i2c.write(_PAJ_ADR, bytes([0x43]))',
            '            drapeaux = i2c.read(_PAJ_ADR, 2)',
            '        except OSError:',
            '            return ""',
            '        bas = drapeaux[0]',
            '        for i in range(8):',
            '            if bas & (1 << i):',
            '                return _PAJ_NOMS[i]',
            '        if drapeaux[1] & 1:',
            '            return "vague"',
            '        return ""',
            '',
            'def _grove_gestes():',
            '    return _grove_obj("gestes", _CapteurGestes)',
        ]);
    }

    Blockly.Blocks['grove_gestes_init'] = { init: function() {
        this.appendDummyInput().appendField("initialiser le capteur de gestes");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Facultatif : le capteur s'initialise à la première lecture.");
    }};
    P.forBlock['grove_gestes_init'] = function(block) {
        piloteGestes();
        return '_grove_objets["gestes"] = _CapteurGestes()\n';
    };

    Blockly.Blocks['grove_gestes_lire'] = { init: function() {
        this.appendDummyInput().appendField("geste détecté");
        this.setOutput(true, "String");
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Texte vide si aucun geste depuis la dernière lecture.");
    }};
    P.forBlock['grove_gestes_lire'] = function(block) {
        piloteGestes();
        return ['_grove_gestes().lire()', P.ORDER_FUNCTION_CALL];
    };

    Blockly.Blocks['grove_gestes_est'] = { init: function() {
        this.appendDummyInput().appendField("le geste détecté est")
            .appendField(new Blockly.FieldDropdown(GESTES_PAJ), "GESTE");
        this.setOutput(true, "Boolean");
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_gestes_est'] = function(block) {
        piloteGestes();
        return ['(_grove_gestes().lire() == "' + block.getFieldValue('GESTE') + '")', P.ORDER_ATOMIC];
    };

    // ---------- Grove : modules I2C ----------
    //
    // Adresses, trames et formules reprises des bibliotheques Seeed
    // (pxt-grove : sensors/AHT20.ts, blocks/GroveLCD1602v1.ts,
    // sensors/VEML6040.ts, sensors/DRV8830.ts, sensors/SCD30.ts,
    // sensors/SCD41.ts). Meme encadrement « pilote grove » que plus haut.

    /** CRC8 Sensirion (polynome 0x31, valeur initiale 0xFF), commun à AHT20 et SCD. */
    function piloteCrc8() {
        pilote('crc8', [
            'def _grove_crc8(donnees):',
            '    crc = 0xFF',
            '    for octet in donnees:',
            '        crc ^= octet',
            '        for _ in range(8):',
            '            if crc & 0x80:',
            '                crc = ((crc << 1) ^ 0x31) & 0xFF',
            '            else:',
            '                crc = (crc << 1) & 0xFF',
            '    return crc',
        ]);
    }

    // --- Température & humidité : AHT20, et DHT20 qui embarque la même puce ---

    function piloteTempHum() {
        importerMicrobit();
        piloteRegistre();
        piloteCrc8();
        pilote('aht20', [
            'class _CapteurTH:',
            '    ADR = 0x38',
            '',
            '    def __init__(self):',
            '        i2c.init()',
            '        sleep(40)',
            '        i2c.write(self.ADR, bytes([0xBE, 0x08, 0x00]))',
            '        sleep(10)',
            '',
            '    def _mesurer(self):',
            '        i2c.write(self.ADR, bytes([0xAC, 0x33, 0x00]))',
            '        sleep(80)',
            '        t = i2c.read(self.ADR, 7)',
            '        # Le 7e octet controle les 6 premiers : mesure rejetee si faux.',
            '        if _grove_crc8(t[0:6]) != t[6]:',
            '            return None',
            '        return t',
            '',
            '    def humidite(self):',
            '        t = self._mesurer()',
            '        if t is None:',
            '            return -1',
            '        brut = (t[1] << 12) + (t[2] << 4) + (t[3] >> 4)',
            '        return brut * 100 / 1048576',
            '',
            '    def temperature(self):',
            '        t = self._mesurer()',
            '        if t is None:',
            '            return -1',
            '        brut = ((t[3] & 0x0F) << 16) + (t[4] << 8) + t[5]',
            '        return brut * 200 / 1048576 - 50',
            '',
            'def _grove_th():',
            '    return _grove_obj("th", _CapteurTH)',
        ]);
    }

    Blockly.Blocks['grove_th_init'] = { init: function() {
        this.appendDummyInput().appendField("initialiser le capteur température & humidité");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("AHT20 ou DHT20 : même puce, adresse I²C 0x38. Facultatif.");
    }};
    P.forBlock['grove_th_init'] = function(block) {
        piloteTempHum();
        return '_grove_objets["th"] = _CapteurTH()\n';
    };

    Blockly.Blocks['grove_th_mesure'] = { init: function() {
        this.appendDummyInput().appendField("capteur T&H :")
            .appendField(new Blockly.FieldDropdown([
                ["température (°C)", "c"], ["température (°F)", "f"], ["humidité (%)", "h"]
            ]), "GRANDEUR");
        this.setOutput(true, "Number");
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_th_mesure'] = function(block) {
        piloteTempHum();
        const g = block.getFieldValue('GRANDEUR');
        if (g === 'h') return ['_grove_th().humidite()', P.ORDER_FUNCTION_CALL];
        if (g === 'f') return ['(_grove_th().temperature() * 9 / 5 + 32)', P.ORDER_ATOMIC];
        return ['_grove_th().temperature()', P.ORDER_FUNCTION_CALL];
    };

    // --- DHT11 et DHT22 (un fil) : la micro:bit les lit en assembleur ARM ; la Galaxia (ESP32) a le module dht
    // de MicroPython, fiable. Une mesure par seconde au plus (DHT11), toutes les 2 s (DHT22) : entre deux, derniere
    // valeur lue. -1 si le capteur ne repond pas (mal branche).
    function piloteDht() {
        importerMicrobit();
        importerModule('dht');
        piloteRegistre();
        pilote('dht', [
            'class _CapteurDHT11:',
            '    PERIODE = 1000',
            '    def __init__(self, broche, decalage=0):',
            '        self._c = self._capteur(machine.Pin(broche.n))',
            '        self._t = None',
            '        self.t, self.h = -1, -1',
            '',
            '    def _capteur(self, p):',
            '        return dht.DHT11(p)',
            '',
            '    def _mesurer(self):',
            '        if self._t is not None and time.ticks_diff(time.ticks_ms(), self._t) < self.PERIODE:',
            '            return self.t != -1',
            '        self._t = time.ticks_ms()',
            '        try:',
            '            self._c.measure()',
            '            self.t, self.h = self._c.temperature(), self._c.humidity()',
            '            return True',
            '        except OSError:',
            '            self.t, self.h = -1, -1',
            '            return False',
            '',
            '    def temperature(self):',
            '        return self.t if self._mesurer() else -1',
            '',
            '    def humidite(self):',
            '        return self.h if self._mesurer() else -1',
            '',
            'class _CapteurDHT22(_CapteurDHT11):',
            '    PERIODE = 2000',
            '',
            '    def _capteur(self, p):',
            '        return dht.DHT22(p)',
            '',
            'def _grove_dht11():',
            '    return _grove_obj("dht11", lambda: _CapteurDHT11(pin1))',
            '',
            'def _grove_dht22():',
            '    return _grove_obj("dht22", lambda: _CapteurDHT22(pin1))',
        ]);
    }

    function blocDefinirDht(type, nomCapteur, nomVariable, classe) {
        Blockly.Blocks[type] = { init: function() {
            this.appendDummyInput().appendField("définir le " + nomCapteur + " sur")
                .appendField(menuBroche(), "BROCHE");
            this.setPreviousStatement(true, null);
            this.setNextStatement(true, null);
            this.setColour(COULEUR_GROVE);
            this.setTooltip("Facultatif : sans ce bloc, le " + nomCapteur + " est pris sur P1. " +
                "-1 si la mesure échoue (capteur mal branché).");
        }};
        P.forBlock[type] = function(block) {
            piloteDht();
            const broche = block.getFieldValue('BROCHE');
            return '_grove_objets["' + nomVariable + '"] = ' + classe + '(' + broche + ')\n';
        };
    }

    function blocMesurerDht(type, nomCapteur, accesseur) {
        Blockly.Blocks[type] = { init: function() {
            this.appendDummyInput().appendField(nomCapteur + " :")
                .appendField(new Blockly.FieldDropdown([
                    ["température (°C)", "c"], ["température (°F)", "f"], ["humidité (%)", "h"]
                ]), "GRANDEUR");
            this.setOutput(true, "Number");
            this.setColour(COULEUR_GROVE);
            this.setTooltip("Mesure du capteur (une mesure par seconde au plus pour le DHT11, toutes les 2 s pour le DHT22). " +
                "-1 si la mesure échoue, jamais une valeur fausse.");
        }};
        P.forBlock[type] = function(block) {
            piloteDht();
            const g = block.getFieldValue('GRANDEUR');
            if (g === 'h') return [accesseur + '().humidite()', P.ORDER_FUNCTION_CALL];
            if (g === 'f') return ['(' + accesseur + '().temperature() * 9 / 5 + 32)', P.ORDER_ATOMIC];
            return [accesseur + '().temperature()', P.ORDER_FUNCTION_CALL];
        };
    }

    blocDefinirDht('grove_dht11_definir', 'DHT11', 'dht11', '_CapteurDHT11');
    blocMesurerDht('grove_dht11_mesure', 'DHT11', '_grove_dht11');
    blocDefinirDht('grove_dht22_definir', 'DHT22', 'dht22', '_CapteurDHT22');
    blocMesurerDht('grove_dht22_mesure', 'DHT22', '_grove_dht22');

    // --- Écran LCD 16x2 v1 (JHD1802) ---

    function piloteLcd() {
        importerMicrobit();
        piloteRegistre();
        pilote('lcd1602', [
            'class _EcranLCD:',
            '    ADR = 0x3E',
            '',
            '    def __init__(self):',
            '        i2c.init()',
            '        self.controle = 0x04',
            '        sleep(50)',
            '        self._commande(0x28)                       # 2 lignes, 5x8',
            '        self._commande(0x08 | self.controle)       # affichage allume',
            '        self._commande(0x06)                       # avance du curseur',
            '        self.effacer()',
            '',
            '    def _commande(self, valeur):',
            '        i2c.write(self.ADR, bytes([0x80, valeur]))',
            '',
            '    def _donnee(self, valeur):',
            '        i2c.write(self.ADR, bytes([0x40, valeur]))',
            '',
            '    def effacer(self):',
            '        self._commande(0x01)',
            '        sleep(2)',
            '',
            '    def allumer(self):',
            '        self.controle = self.controle | 0x04',
            '        self._commande(0x08 | self.controle)',
            '',
            '    def eteindre(self):',
            '        self.controle = self.controle & 0xFB',
            '        self._commande(0x08 | self.controle)',
            '',
            '    def texte(self, message, x, y):',
            '        x = max(0, min(15, int(x)))',
            '        y = max(0, min(1, int(y)))',
            '        self._commande((x | 0x80) if y == 0 else (x | 0xC0))',
            '        for c in str(message)[:16 - x]:',
            '            self._donnee(ord(c))',
            '',
            'def _grove_lcd():',
            '    return _grove_obj("lcd", _EcranLCD)',
        ]);
    }

    Blockly.Blocks['grove_lcd_init'] = { init: function() {
        this.appendDummyInput().appendField("initialiser l'écran LCD 16x2");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Adresse I²C 0x3E. Facultatif : l'écran s'initialise à la première utilisation.");
    }};
    P.forBlock['grove_lcd_init'] = function(block) {
        piloteLcd();
        return '_grove_objets["lcd"] = _EcranLCD()\n';
    };

    Blockly.Blocks['grove_lcd_texte'] = { init: function() {
        this.appendValueInput("TEXTE").appendField("LCD : afficher");
        this.appendValueInput("X").setCheck("Number").appendField("en x");
        this.appendValueInput("Y").setCheck("Number").appendField("y");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("x de 0 à 15, y de 0 à 1.");
    }};
    P.forBlock['grove_lcd_texte'] = function(block) {
        piloteLcd();
        const x = P.valueToCode(block, 'X', P.ORDER_NONE) || '0';
        const y = P.valueToCode(block, 'Y', P.ORDER_NONE) || '0';
        return '_grove_lcd().texte(' + versTexte(block, 'TEXTE') + ', ' + x + ', ' + y + ')\n';
    };

    Blockly.Blocks['grove_lcd_effacer'] = { init: function() {
        this.appendDummyInput().appendField("LCD : effacer");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_lcd_effacer'] = function(block) {
        piloteLcd();
        return '_grove_lcd().effacer()\n';
    };

    Blockly.Blocks['grove_lcd_alimenter'] = { init: function() {
        this.appendDummyInput().appendField("LCD :")
            .appendField(new Blockly.FieldDropdown([
                ["allumer", "allumer"], ["éteindre", "eteindre"]
            ]), "ETAT").appendField("l'affichage");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Masque ou affiche les caractères. Le rétroéclairage de cet écran " +
                        "monochrome reste allumé en permanence : il ne se commande pas.");
    }};
    P.forBlock['grove_lcd_alimenter'] = function(block) {
        piloteLcd();
        return '_grove_lcd().' + block.getFieldValue('ETAT') + '()\n';
    };

    // --- Écran LCD 16x2 RGB Backlight V4.0 (JHD1313M3) ---
    //
    // Deux circuits I2C sur le meme module : le texte (0x3E, memes commandes
    // que le LCD v1 ci-dessus) et le retro-eclairage RGB (0x62, puce PCA9633
    // sur la V4.0 ; la V5.0 passe a 0x30 / SGM31323 et n'est PAS geree ici).
    // Sequence d'initialisation du retro-eclairage donnee par la fiche Seeed :
    // MODE1 = 0, MODE2 = 0, LEDOUT = 0xAA (PWM individuel sur les trois voies),
    // puis PWM : registre 4 = rouge, 3 = vert, 2 = bleu. Alimentation 5 V
    // (la V4.0 n'accepte pas le 3,3 V).

    function piloteLcdRgb() {
        importerMicrobit();
        piloteRegistre();
        pilote('lcdrgb', [
            'class _EcranLCDRGB:',
            '    ADR = 0x3E',
            '    RGB = 0x62',
            '',
            '    def __init__(self):',
            '        i2c.init()',
            '        self.controle = 0x04',
            '        self.couleur = (255, 255, 255)',
            '        self.fond_actif = True',
            '        sleep(50)',
            '        self._commande(0x28)                       # 2 lignes, 5x8',
            '        sleep(5)',
            '        self._commande(0x28)',
            '        sleep(1)',
            '        self._commande(0x28)',
            '        self._commande(0x08 | self.controle)       # affichage allume',
            '        self.effacer()',
            '        self._commande(0x06)                       # avance du curseur',
            '        self._rgb(0x00, 0x00)                      # MODE1',
            '        self._rgb(0x01, 0x00)                      # MODE2',
            '        self._rgb(0x08, 0xAA)                      # LEDOUT : PWM sur R, V, B',
            '        self.fond(255, 255, 255)',
            '',
            '    def _commande(self, valeur):',
            '        i2c.write(self.ADR, bytes([0x80, valeur]))',
            '',
            '    def _donnee(self, valeur):',
            '        i2c.write(self.ADR, bytes([0x40, valeur]))',
            '',
            '    def _rgb(self, registre, valeur):',
            '        i2c.write(self.RGB, bytes([registre, valeur]))',
            '',
            '    def effacer(self):',
            '        self._commande(0x01)',
            '        sleep(2)',
            '',
            '    def allumer(self):',
            '        self.controle = self.controle | 0x04',
            '        self._commande(0x08 | self.controle)',
            '',
            '    def eteindre(self):',
            '        self.controle = self.controle & 0xFB',
            '        self._commande(0x08 | self.controle)',
            '',
            '    def texte(self, message, x, y):',
            '        x = max(0, min(15, int(x)))',
            '        y = max(0, min(1, int(y)))',
            '        self._commande((x | 0x80) if y == 0 else (x | 0xC0))',
            '        for c in str(message)[:16 - x]:',
            '            self._donnee(ord(c))',
            '',
            '    def _ecrire_fond(self, r, v, b):',
            '        self._rgb(0x04, r)',
            '        self._rgb(0x03, v)',
            '        self._rgb(0x02, b)',
            '',
            '    def fond(self, r, v, b):',
            '        r = max(0, min(255, int(r)))',
            '        v = max(0, min(255, int(v)))',
            '        b = max(0, min(255, int(b)))',
            '        self.couleur = (r, v, b)',
            '        if self.fond_actif:',
            '            self._ecrire_fond(r, v, b)',
            '',
            '    def retro(self, actif):',
            '        self.fond_actif = actif',
            '        if actif:',
            '            self._ecrire_fond(self.couleur[0], self.couleur[1], self.couleur[2])',
            '        else:',
            '            self._ecrire_fond(0, 0, 0)',
            '',
            'def _grove_lcdrgb():',
            '    return _grove_obj("lcdrgb", _EcranLCDRGB)',
        ]);
    }

    Blockly.Blocks['grove_lcdrgb_init'] = { init: function() {
        this.appendDummyInput().appendField("initialiser l'écran LCD RGB (V4.0)");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Grove LCD RGB Backlight V4.0 (JHD1313M3) : texte à l'adresse I²C 0x3E, " +
                        "rétroéclairage à 0x62, alimentation 5 V. Facultatif : l'écran s'initialise " +
                        "à la première utilisation (fond blanc).");
    }};
    P.forBlock['grove_lcdrgb_init'] = function(block) {
        piloteLcdRgb();
        return '_grove_objets["lcdrgb"] = _EcranLCDRGB()\n';
    };

    Blockly.Blocks['grove_lcdrgb_texte'] = { init: function() {
        this.appendValueInput("TEXTE").appendField("LCD RGB : afficher");
        this.appendValueInput("X").setCheck("Number").appendField("en x");
        this.appendValueInput("Y").setCheck("Number").appendField("y");
        this.setInputsInline(false);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("x de 0 à 15, y de 0 à 1.");
    }};
    P.forBlock['grove_lcdrgb_texte'] = function(block) {
        piloteLcdRgb();
        const x = P.valueToCode(block, 'X', P.ORDER_NONE) || '0';
        const y = P.valueToCode(block, 'Y', P.ORDER_NONE) || '0';
        return '_grove_lcdrgb().texte(' + versTexte(block, 'TEXTE') + ', ' + x + ', ' + y + ')\n';
    };

    Blockly.Blocks['grove_lcdrgb_effacer'] = { init: function() {
        this.appendDummyInput().appendField("LCD RGB : effacer");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_lcdrgb_effacer'] = function(block) {
        piloteLcdRgb();
        return '_grove_lcdrgb().effacer()\n';
    };

    Blockly.Blocks['grove_lcdrgb_alimenter'] = { init: function() {
        this.appendDummyInput().appendField("LCD RGB :")
            .appendField(new Blockly.FieldDropdown([
                ["allumer", "allumer"], ["éteindre", "eteindre"]
            ]), "ETAT").appendField("l'affichage");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Masque ou affiche les caractères (ils sont conservés). " +
                        "Le rétroéclairage se commande à part : voir « rétroéclairage ».");
    }};
    P.forBlock['grove_lcdrgb_alimenter'] = function(block) {
        piloteLcdRgb();
        return '_grove_lcdrgb().' + block.getFieldValue('ETAT') + '()\n';
    };

    Blockly.Blocks['grove_lcdrgb_fond_couleur'] = { init: function() {
        this.appendDummyInput().appendField("LCD RGB : rétroéclairage")
            .appendField(menuCouleur(), "COULEUR");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Choisit la couleur du fond. « noir » éteint le fond (aucune lumière).");
    }};
    P.forBlock['grove_lcdrgb_fond_couleur'] = function(block) {
        piloteLcdRgb();
        const c = Number(block.getFieldValue('COULEUR'));
        return '_grove_lcdrgb().fond(' + ((c >> 16) & 255) + ', ' + ((c >> 8) & 255) + ', ' + (c & 255) + ')\n';
    };

    Blockly.Blocks['grove_lcdrgb_fond_rvb'] = { init: function() {
        this.appendValueInput("R").setCheck("Number").appendField("LCD RGB : rétroéclairage rouge");
        this.appendValueInput("V").setCheck("Number").appendField("vert");
        this.appendValueInput("B").setCheck("Number").appendField("bleu");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Chaque intensité va de 0 à 255.");
    }};
    P.forBlock['grove_lcdrgb_fond_rvb'] = function(block) {
        piloteLcdRgb();
        const r = P.valueToCode(block, 'R', P.ORDER_NONE) || '0';
        const v = P.valueToCode(block, 'V', P.ORDER_NONE) || '0';
        const b = P.valueToCode(block, 'B', P.ORDER_NONE) || '0';
        return '_grove_lcdrgb().fond(' + r + ', ' + v + ', ' + b + ')\n';
    };

    Blockly.Blocks['grove_lcdrgb_retro'] = { init: function() {
        this.appendDummyInput().appendField("LCD RGB :")
            .appendField(new Blockly.FieldDropdown([
                ["allumer", "True"], ["éteindre", "False"]
            ]), "ETAT").appendField("le rétroéclairage");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Éteindre coupe la lumière du fond ; allumer rétablit la dernière couleur choisie.");
    }};
    P.forBlock['grove_lcdrgb_retro'] = function(block) {
        piloteLcdRgb();
        return '_grove_lcdrgb().retro(' + block.getFieldValue('ETAT') + ')\n';
    };

    // --- Capteur de couleur VEML6040 ---

    function piloteCouleur() {
        importerMicrobit();
        piloteRegistre();
        pilote('veml6040', [
            'class _CapteurCouleur:',
            '    ADR = 0x10',
            '    CANAUX = {"rouge": 0x08, "vert": 0x09, "bleu": 0x0A, "blanc": 0x0B}',
            '',
            '    def __init__(self):',
            '        i2c.init()',
            '        # Configuration : mesure continue, integration 40 ms.',
            '        i2c.write(self.ADR, bytes([0x00, 0x00, 0x00]))',
            '        sleep(50)',
            '',
            '    def lire(self, canal):',
            '        i2c.write(self.ADR, bytes([self.CANAUX[canal]]))',
            '        t = i2c.read(self.ADR, 2)',
            '        return t[0] + (t[1] << 8)   # 16 bits, octet de poids faible en tete',
            '',
            'def _grove_couleur():',
            '    return _grove_obj("couleur", _CapteurCouleur)',
        ]);
    }

    Blockly.Blocks['grove_couleur_init'] = { init: function() {
        this.appendDummyInput().appendField("initialiser le capteur de couleur");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("VEML6040, adresse I²C 0x10. Facultatif.");
    }};
    P.forBlock['grove_couleur_init'] = function(block) {
        piloteCouleur();
        return '_grove_objets["couleur"] = _CapteurCouleur()\n';
    };

    Blockly.Blocks['grove_couleur_lire'] = { init: function() {
        this.appendDummyInput().appendField("capteur de couleur : canal")
            .appendField(new Blockly.FieldDropdown([
                ["rouge", "rouge"], ["vert", "vert"], ["bleu", "bleu"], ["blanc", "blanc"]
            ]), "CANAL");
        this.setOutput(true, "Number");
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Valeur brute sur 16 bits.");
    }};
    P.forBlock['grove_couleur_lire'] = function(block) {
        piloteCouleur();
        return ['_grove_couleur().lire("' + block.getFieldValue('CANAL') + '")', P.ORDER_FUNCTION_CALL];
    };

    // --- Pilote moteur DRV8830 (deux canaux, deux adresses) ---

    function piloteMoteur() {
        importerMicrobit();
        pilote('drv8830', [
            '# Canal 1 : adresse 8 bits 0xCA, canal 2 : 0xC0, decalees d un bit.',
            '_DRV_ADR = {1: 0x65, 2: 0x60}',
            '',
            'def _grove_moteur_ecrire(canal, registre, valeur):',
            '    i2c.init()',
            '    i2c.write(_DRV_ADR[canal], bytes([registre, valeur]))',
            '',
            'def _grove_moteur_vitesse(canal, vitesse):',
            '    vitesse = max(-63, min(63, int(vitesse)))',
            '    _grove_moteur_ecrire(canal, 0x01, 0x80)   # effacer un defaut en attente',
            '    sens = 0x01 if vitesse < 0 else 0x02',
            '    _grove_moteur_ecrire(canal, 0x00, ((abs(vitesse) & 0x3F) << 2) | sens)',
            '',
            'def _grove_moteur_arret(canal):',
            '    _grove_moteur_ecrire(canal, 0x00, 0x00)',
            '',
            'def _grove_moteur_frein(canal):',
            '    _grove_moteur_ecrire(canal, 0x00, 0x03)',
            '',
            'def _grove_moteur_effacer_defaut(canal):',
            '    _grove_moteur_ecrire(canal, 0x01, 0x80)',
            '',
            'def _grove_moteur_defaut(canal):',
            '    i2c.init()',
            '    i2c.write(_DRV_ADR[canal], bytes([0x01]))',
            '    return i2c.read(_DRV_ADR[canal], 1)[0]',
        ]);
    }

    const menuCanalMoteur = () => new Blockly.FieldDropdown([["1", "1"], ["2", "2"]]);

    Blockly.Blocks['grove_moteur_vitesse'] = { init: function() {
        this.appendValueInput("VITESSE").setCheck("Number")
            .appendField("moteur canal").appendField(menuCanalMoteur(), "CANAL")
            .appendField("vitesse");
        this.setInputsInline(true);
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("De -63 à 63. Négatif pour tourner à l'envers.");
    }};
    P.forBlock['grove_moteur_vitesse'] = function(block) {
        piloteMoteur();
        const v = P.valueToCode(block, 'VITESSE', P.ORDER_NONE) || '0';
        return '_grove_moteur_vitesse(' + block.getFieldValue('CANAL') + ', ' + v + ')\n';
    };

    Blockly.Blocks['grove_moteur_action'] = { init: function() {
        this.appendDummyInput()
            .appendField(new Blockly.FieldDropdown([
                ["arrêter", "arret"], ["freiner", "frein"], ["effacer le défaut sur", "effacer_defaut"]
            ]), "ACTION")
            .appendField("le moteur canal").appendField(menuCanalMoteur(), "CANAL");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_moteur_action'] = function(block) {
        piloteMoteur();
        return '_grove_moteur_' + block.getFieldValue('ACTION') +
               '(' + block.getFieldValue('CANAL') + ')\n';
    };

    Blockly.Blocks['grove_moteur_defaut'] = { init: function() {
        this.appendDummyInput().appendField("défaut du moteur canal").appendField(menuCanalMoteur(), "CANAL");
        this.setOutput(true, "Number");
        this.setColour(COULEUR_GROVE);
        this.setTooltip("0 si tout va bien.");
    }};
    P.forBlock['grove_moteur_defaut'] = function(block) {
        piloteMoteur();
        return ['_grove_moteur_defaut(' + block.getFieldValue('CANAL') + ')', P.ORDER_FUNCTION_CALL];
    };

    // --- Capteurs de CO2 SCD30 et SCD41 ---

    function piloteScd30() {
        importerMicrobit();
        piloteRegistre();
        importerModule('struct');
        piloteCrc8();
        pilote('scd30', [
            'class _CapteurSCD30:',
            '    ADR = 0x61',
            '',
            '    def __init__(self):',
            '        i2c.init()',
            '        self._commande(0x0010, 0x0000)   # mesure continue',
            '        sleep(20)',
            '',
            '    def _commande(self, commande, valeur):',
            '        trame = bytes([commande >> 8, commande & 0xFF, valeur >> 8, valeur & 0xFF])',
            '        i2c.write(self.ADR, trame + bytes([_grove_crc8(trame[2:4])]))',
            '',
            '    def _pret(self):',
            '        i2c.write(self.ADR, bytes([0x02, 0x02]))',
            '        sleep(3)',
            '        t = i2c.read(self.ADR, 3)',
            '        return ((t[0] << 8) + t[1]) != 0',
            '',
            '    def lire(self, grandeur):',
            '        if not self._pret():',
            '            return -1',
            '        i2c.write(self.ADR, bytes([0x03, 0x00]))',
            '        sleep(3)',
            '        t = i2c.read(self.ADR, 18)',
            '        # Trois flottants, chacun en deux moities suivies de leur CRC.',
            '        depart = {"co2": 0, "temperature": 6, "humidite": 12}[grandeur]',
            '        d = depart',
            '        return struct.unpack(">f", bytes([t[d], t[d+1], t[d+3], t[d+4]]))[0]',
            '',
            'def _grove_scd30():',
            '    return _grove_obj("scd30", _CapteurSCD30)',
        ]);
    }

    function piloteScd41() {
        importerMicrobit();
        piloteRegistre();
        pilote('scd41', [
            'class _CapteurSCD41:',
            '    ADR = 0x62',
            '',
            '    def __init__(self):',
            '        i2c.init()',
            '        self._commande(0x3F86)   # arreter une mesure periodique en cours',
            '        sleep(500)',
            '        self._commande(0x3646)   # reinitialiser',
            '        sleep(30)',
            '        self._commande(0x21B1)   # demarrer la mesure periodique',
            '        sleep(10)',
            '',
            '    def _commande(self, commande):',
            '        i2c.write(self.ADR, bytes([commande >> 8, commande & 0xFF]))',
            '',
            '    def _pret(self):',
            '        self._commande(0xE4B8)',
            '        sleep(2)',
            '        t = i2c.read(self.ADR, 3)',
            '        return (((t[0] << 8) + t[1]) & 0x07FF) != 0',
            '',
            '    def lire(self, grandeur):',
            '        if not self._pret():',
            '            return -1',
            '        self._commande(0xEC05)',
            '        sleep(2)',
            '        t = i2c.read(self.ADR, 9)',
            '        if grandeur == "co2":',
            '            return (t[0] << 8) + t[1]',
            '        if grandeur == "temperature":',
            '            return ((t[3] << 8) + t[4]) * 175.0 / 65535.0 - 45.0',
            '        return ((t[6] << 8) + t[7]) * 100.0 / 65535.0',
            '',
            'def _grove_scd41():',
            '    return _grove_obj("scd41", _CapteurSCD41)',
        ]);
    }

    const GRANDEURS_CO2 = [["CO₂ (ppm)", "co2"], ["température (°C)", "temperature"], ["humidité (%)", "humidite"]];

    Blockly.Blocks['grove_scd30_init'] = { init: function() {
        this.appendDummyInput().appendField("initialiser le capteur CO₂ SCD30");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Adresse I²C 0x61. Facultatif.");
    }};
    P.forBlock['grove_scd30_init'] = function(block) {
        piloteScd30();
        return '_grove_objets["scd30"] = _CapteurSCD30()\n';
    };

    Blockly.Blocks['grove_scd30_lire'] = { init: function() {
        this.appendDummyInput().appendField("SCD30 :")
            .appendField(new Blockly.FieldDropdown(GRANDEURS_CO2), "GRANDEUR");
        this.setOutput(true, "Number");
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_scd30_lire'] = function(block) {
        piloteScd30();
        return ['_grove_scd30().lire("' + block.getFieldValue('GRANDEUR') + '")', P.ORDER_FUNCTION_CALL];
    };

    Blockly.Blocks['grove_scd41_init'] = { init: function() {
        this.appendDummyInput().appendField("initialiser le capteur CO₂ SCD41");
        this.setPreviousStatement(true, null);
        this.setNextStatement(true, null);
        this.setColour(COULEUR_GROVE);
        this.setTooltip("Adresse I²C 0x62. Facultatif.");
    }};
    P.forBlock['grove_scd41_init'] = function(block) {
        piloteScd41();
        return '_grove_objets["scd41"] = _CapteurSCD41()\n';
    };

    Blockly.Blocks['grove_scd41_lire'] = { init: function() {
        this.appendDummyInput().appendField("SCD41 :")
            .appendField(new Blockly.FieldDropdown(GRANDEURS_CO2), "GRANDEUR");
        this.setOutput(true, "Number");
        this.setColour(COULEUR_GROVE);
    }};
    P.forBlock['grove_scd41_lire'] = function(block) {
        piloteScd41();
        return ['_grove_scd41().lire("' + block.getFieldValue('GRANDEUR') + '")', P.ORDER_FUNCTION_CALL];
    };

    // ================================================================ simulation (propre à la Galaxia)
    const js = J.forBlock;
    const bP = b => "'P" + b.getFieldValue('BROCHE').slice(3) + "'";
    const jv = (b, n, d) => J.valueToCode(b, n, 99) || d;
    const hex = b => "'#" + b.getFieldValue('COULEUR').slice(2).toLowerCase() + "'";
    const rvbHex = b => `S.rvbHex(${jv(b, 'R', '0')}, ${jv(b, 'V', '0')}, ${jv(b, 'B', '0')})`;
    js.grove_led_etat = b => `S.brocheEcrire(${bP(b)}, ${b.getFieldValue('ETAT')});\n`;
    js.grove_led_luminosite = b => `S.mli(${bP(b)}, (${jv(b, 'NIVEAU', '1023')}) * 100 / 1023);\n`;
    js.grove_ruban_definir = b => `S.rubanDefinir(${bP(b)}, ${b.getFieldValue('NB')});\n`;
    js.grove_ruban_couleur = b => `S.rubanTout(${hex(b)});\n`;
    js.grove_ruban_effacer = () => "S.rubanTout('#000000');\n";
    js.grove_ruban_couleur_index = b => `S.rubanLed(${jv(b, 'INDEX', '0')}, ${hex(b)});\n`;
    js.grove_ruban_effacer_index = b => `S.rubanLed(${jv(b, 'INDEX', '0')}, '#000000');\n`;
    js.grove_ruban_perso = b => `S.rubanTout(${rvbHex(b)});\n`;
    js.grove_ruban_perso_index = b => `S.rubanLed(${jv(b, 'INDEX', '0')}, ${rvbHex(b)});\n`;
    js.grove_ruban_luminosite = b => `S.rubanLuminosite(${jv(b, 'NIVEAU', '100')});\n`;
    js.grove_ultrason_cm = () => ["Math.round(S.capteur('distance'))", 2];
    js.grove_ultrason_pouces = () => ["Math.round(S.capteur('distance') / 2.54)", 2];
    js.grove_joystick_valeur = b => [`S.joystick(${bP(b)})`, 2];
    js.grove_joystick_direction = b => [`S.joystickVers('${b.getFieldValue('DIRECTION')}')`, 2];
    js.grove_joystick_bouton = () => ["(S.capteur('joy_x') < 250)", 0];
    js.grove_potentiometre = b => [`S.unite(S.brocheAnalogique(${bP(b)}) * 1023 / 4095, '${b.getFieldValue('UNITE')}', 300)`, 2];
    js.grove_lumiere = b => [`S.unite(S.brocheAnalogique(${bP(b)}) * 1023 / 4095, '${b.getFieldValue('UNITE')}', 300)`, 2];
    js.grove_bouton_appuye = b => [`(S.brocheLire(${bP(b)}) === 1)`, 0];
    js.grove_pir = b => [`(S.brocheLire(${bP(b)}) === 1)`, 0];
    js.grove_buzzer_etat = b => `S.buzzerGrove(${bP(b)}, ${b.getFieldValue('ETAT')});\n`;
    js.grove_buzzer_bip = b => `S.buzzerGrove(${bP(b)}, 1);\nawait S.attendre(${jv(b, 'DUREE', '200')});\nS.buzzerGrove(${bP(b)}, 0);\n`;
    js.grove_relais = b => `S.brocheEcrire(${bP(b)}, ${b.getFieldValue('ETAT')});\n`;
    js.grove_bouton_lorsque = () => '';
    // ---- lots 2 et 3 : écrans, afficheurs et modules I2C / série (état dans S.grove, lu par le montage)
    const tx = (b, n, d) => `S.texte(${jv(b, n, d)})`;
    js.grove_4d_definir = () => "S.d4('effacer');\n";
    js.grove_4d_nombre = b => `S.d4('nombre', ${jv(b, 'VALEUR', '0')});\n`;
    js.grove_4d_chiffre = b => `S.d4('chiffre', ${jv(b, 'VALEUR', '0')}, ${jv(b, 'POSITION', '0')});\n`;
    js.grove_4d_points = b => `S.d4('points', ${b.getFieldValue('ETAT') === 'True'});\n`;
    js.grove_4d_luminosite = b => `S.d4('luminosite', ${jv(b, 'NIVEAU', '7')});\n`;
    js.grove_4d_effacer = () => "S.d4('effacer');\n";
    const MP3 = { lecture_pause: 'lecture / pause', stop: 'arrêt', suivant: 'piste suivante', precedent: 'piste précédente',
                  'volume+': 'volume +', 'volume-': 'volume −' };
    js.grove_mp3_ordre = b => `S.mp3(${JSON.stringify(MP3[b.getFieldValue('ORDRE')] || '')});\n`;
    js.grove_mp3_piste = b => `S.mp3('piste ' + (${jv(b, 'PISTE', '1')}));\n`;
    js.grove_mp3_volume = b => `S.mp3('volume ' + (${jv(b, 'VOLUME', '20')}) + ' / 31');\n`;
    js.grove_mp3_mode = b => `S.mp3(${JSON.stringify('mode ' + ['une fois', 'répéter la piste', 'tout répéter', 'aléatoire'][Number(b.getFieldValue('MODE'))])});\n`;
    js.grove_oled_init = () => "S.ecran('oled', 'effacer');\n";
    js.grove_oled_texte = b => `S.ecran('oled', 'texte', ${tx(b, 'TEXTE', "''")}, ${jv(b, 'X', '0')}, ${jv(b, 'Y', '0')});\n`;
    js.grove_oled_effacer = () => "S.ecran('oled', 'effacer');\n";
    for (const e of ['lcd', 'lcdrgb']) {
        js['grove_' + e + '_init'] = () => `S.ecran('${e}', 'effacer');\n`;
        js['grove_' + e + '_texte'] = b => `S.ecran('${e}', 'texte', ${tx(b, 'TEXTE', "''")}, ${jv(b, 'X', '0')}, ${jv(b, 'Y', '0')});\n`;
        js['grove_' + e + '_effacer'] = () => `S.ecran('${e}', 'effacer');\n`;
        js['grove_' + e + '_alimenter'] = b => `S.ecran('${e}', 'allume', ${b.getFieldValue('ETAT') === 'allumer'});\n`;
    }
    js.grove_lcdrgb_fond_couleur = b => {
        const c = Number(b.getFieldValue('COULEUR'));
        return `S.ecran('lcdrgb', 'fond', ${(c >> 16) & 255}, ${(c >> 8) & 255}, ${c & 255});\n`;
    };
    js.grove_lcdrgb_fond_rvb = b => `S.ecran('lcdrgb', 'fond', ${jv(b, 'R', '0')}, ${jv(b, 'V', '0')}, ${jv(b, 'B', '0')});\n`;
    js.grove_lcdrgb_retro = b => `S.ecran('lcdrgb', 'retro', ${b.getFieldValue('ETAT') === 'True'});\n`;
    js.grove_barre_niveau = b => `S.barre('niveau', ${jv(b, 'NIVEAU', '0')});\n`;
    js.grove_barre_led = b => `S.barre('led', ${jv(b, 'LED', '1')}, ${b.getFieldValue('ETAT') === '1'});\n`;
    js.grove_bmp280 = b => [{ pression: "S.capteurGrove('pression', 1013)", temperature: "S.capteur('temperature')",
                              altitude: "Math.round(44330 * (1 - Math.pow(S.capteurGrove('pression', 1013) / 1013.25, 0.1903)))" }[b.getFieldValue('GRANDEUR')], 2];
    js.grove_sgp30 = b => [b.getFieldValue('GRANDEUR') === 'eco2' ? "S.capteurGrove('co2', 420)" : "S.capteurGrove('cov', 0)", 2];
    js.grove_rtc_regler = b => `S.rtcRegler(${['ANNEE', 'MOIS', 'JOUR', 'HEURE', 'MINUTE', 'SECONDE'].map((n, i) => jv(b, n, ['2026', '1', '1', '0', '0', '0'][i])).join(', ')});\n`;
    js.grove_rtc_lire = b => [`S.rtc('${b.getFieldValue('CHAMP')}')`, 2];
    js.grove_rtc_texte = () => ["S.rtc('texte')", 2];
    js.grove_pca_init = () => '';
    js.grove_pca_angle = b => `S.servo('S' + (${jv(b, 'VOIE', '0')}), ${jv(b, 'ANGLE', '90')});\n`;
    js.grove_pca_continu = b => `S.servoContinu('S' + (${jv(b, 'VOIE', '0')}), ${jv(b, 'VITESSE', '0')});\n`;
    js.grove_gestes_init = () => '';
    js.grove_gestes_lire = () => ["S.gesteGrove()", 2];
    js.grove_gestes_est = b => [`(S.gesteGrove() === '${b.getFieldValue('GESTE')}')`, 0];
    js.grove_th_init = () => '';
    const thermo = b => [{ c: "S.capteur('temperature')", f: "(S.capteur('temperature') * 9 / 5 + 32)", h: "S.capteur('humidite')" }[b.getFieldValue('GRANDEUR')], 2];
    js.grove_th_mesure = thermo;
    js.grove_dht11_definir = js.grove_dht22_definir = () => '';
    js.grove_dht11_mesure = js.grove_dht22_mesure = thermo;
    js.grove_couleur_init = () => '';
    js.grove_couleur_lire = b => [`S.couleurGrove('${b.getFieldValue('CANAL')}')`, 2];
    js.grove_moteur_vitesse = b => `S.moteurGrove(${b.getFieldValue('CANAL')}, ${jv(b, 'VITESSE', '0')});\n`;
    js.grove_moteur_action = b => `S.moteurGrove(${b.getFieldValue('CANAL')}, 0, '${b.getFieldValue('ACTION')}');\n`;
    js.grove_moteur_defaut = () => ['0', 0];
    for (const c of ['scd30', 'scd41']) {
        js['grove_' + c + '_init'] = () => '';
        js['grove_' + c + '_lire'] = b => [{ co2: "S.capteurGrove('co2', 420)", temperature: "S.capteur('temperature')", humidite: "S.capteur('humidite')" }[b.getFieldValue('GRANDEUR')] || '0', 2];
    }
    window.EB_CHAPEAUX.push('grove_bouton_lorsque');
})();
