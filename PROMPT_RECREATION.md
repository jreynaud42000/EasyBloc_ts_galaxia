# Prompt de recréation — EasyBloc Galaxia (éditeur par blocs pour la carte Thingz Galaxia)

> État décrit : décembre 2026, version V0.9 (dépôt `EasyBloc_ts_galaxia`).
> À copier-coller intégralement dans une IA. Tout ce qui suit est prescriptif : chaque point marqué **PIÈGE**
> correspond à une erreur réellement commise puis corrigée pendant le développement. Les ignorer redonne une
> application qui semble marcher mais qui casse au premier usage réel.
> Ce prompt décrit le **résultat** à obtenir et les choix déjà tranchés ; quand une valeur précise compte (port, clé,
> nom de canal, format de fichier), elle est donnée telle quelle.

---

Agis en développeur expert JavaScript, Blockly et MicroPython. Génère une application web **locale**, sans build ni
gestionnaire de paquets côté navigateur, qui permet de programmer la carte **Galaxia** de Thingz avec des blocs, de voir
la transcription **MicroPython**, de **simuler** le programme sur une carte dessinée, de **téléverser** le programme
dans la carte par Web Serial, et qui sert de support de cours de technologie au collège (cycle 4, programme français).

Le code, les commentaires, l'interface et la documentation sont **en français**, avec le système métrique, dans un
langage professionnel précis et bienveillant. Les élèves ont 11 à 15 ans : textes courts, verbes à l'infinitif dans les
consignes, aucune notion technique non expliquée.

L'application reprend l'interface et une grande partie du code d'un éditeur jumeau, **EasyBloc micro:bit** : si tu
disposes de ce projet, recopie ses fichiers communs plutôt que de les réécrire (indiqué « repris de la micro:bit »).
Sinon, construis-les d'après les descriptions ci-dessous.

## 1. Architecture imposée

Un seul dossier, servi par son propre serveur Python (§2). Aucun framework, aucun bundler : des fichiers `.js`
chargés par `<script>` dans un ordre précis (les modules ES sont signalés).

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page unique : bandeau, colonne des catégories, zone de blocs, panneau Code, simulateur (carte SVG + écran canvas), vue montage, console avec onglet Graphique, fenêtres (fiches, exercices) |
| `multi.html` | Multi-éditeur : deux `<iframe>` `index.html?editeur=1` et `?editeur=2` côte à côte, redimensionnables |
| `css/interface.css` | Feuille de style de l'interface (reprise de la micro:bit) : bandeau, thèmes clair/sombre, contraste élevé, saisons |
| `css/galaxia.css` | Ajouts Galaxia : carte dessinée, capteurs simulés, Neopixel, console |
| `css/reseau.css` | Vue Réseau type Filius (§13) |
| `js/blocs.js` | Blocs cœur Galaxia, couleurs `window.EB_COULEURS`, générateurs `genererPython(ws)` et `genererSimulation(ws)`, liste des chapeaux `window.EB_CHAPEAUX` |
| `js/blocs2.js` | Blocs complémentaires : dessin à l'écran, compteurs d'appuis, gestes, inclinaison, servomoteurs, buzzer, Neopixel, ultrasons, DHT, modules simples, Wi-Fi, HTTP, conversion d'échelle |
| `js/grove.js` | Catégorie Grove (75 blocs) et couche de compatibilité micro:bit (§10) |
| `js/reseau.js` | Blocs Réseau (IP fixe, messages entre cartes, chiffrement…) et réseau simulé (§12) |
| `js/boite.js` | Boîte à outils (`window.EB_BOITE`, catégories et sous-catégories) |
| `js/options.js` | Panneau enseignant (Ctrl+Alt+Maj+A) : ordre, masquage, nom et couleur des catégories |
| `js/simulateur.js` | Exécution du programme traduit en JavaScript, objet `S`, état de la carte, export `window.EB_simulateur` (§8) |
| `js/serie.js` | Web Serial : connexion, console, téléversement dans `code.py` (§6) |
| `js/themes.js`, `js/icones.js`, `js/bandeau.js`, `js/graphique.js`, `js/tuto.js` | Thèmes Blockly, icônes SVG, colle du bandeau, traceur de courbes, visites guidées (repris de la micro:bit) |
| `js/app.js` | Espace de travail Blockly, menus, fichiers, panneaux, console, sauvegarde automatique (§7) |
| `js/fiches.js` | « Expliquer ce bloc » et pages d'aide dans une fenêtre intégrée (§14) |
| `js/montage.js` (**module ES**) | Vue montage : la carte, une carte d'extension, les modules et les câbles d'après les blocs (§11) |
| `js/modules-dessins.js` | Dessins SVG des modules Grove (importé par montage.js) |
| `js/montage-galaxia.js` | État des modules du montage lu dans le simulateur |
| `js/exercices.js` (**module ES**) + `exercices.json` | Exercices pas à pas (§15) |
| `js/reseau-vue.js` | Vue Réseau plein écran type Filius (§13) |
| `aide/` | Une fiche HTML par bloc (`aide/<type>.html`), `style-aide.css`, pages `tuto-firmware.html`, `vue-reseau.html` et leurs images |
| `outils/fiches/`, `outils/exercices/` | Fabrication des fiches et de `exercices.json` — **non livrés** aux utilisateurs |
| `lib/` | Blockly 13.5.1 en **copie locale** (+ `field_colour.js`, champ couleur séparé depuis la v11) (`blockly_compressed.js`, `blocks_compressed.js`, `python_compressed.js`, `javascript_compressed.js`, `msg/fr.js`, `media/`), police Inter (`lib/polices`) |
| `app.py` + `profil_app.py` | Serveur local (§2) |
| `app.spec`, `version_info.txt`, `icone.ico` | Exécutable Windows (§16) |
| `lancer_projet.bat` | `python app.py` avec une fenêtre console |
| `readme.txt`, `ETAT_DU_PROJET.md` | Documentation utilisateur et état technique (à tenir à jour à chaque lot) |

Ordre des scripts dans `index.html` : Blockly (+ fr), `js/blocs.js`, `js/blocs2.js`, `js/grove.js`, `js/reseau.js`,
`js/boite.js`, `js/options.js`, `js/simulateur.js`, `js/serie.js`, `js/themes.js`, `js/icones.js`, `js/app.js`,
`js/bandeau.js`, `js/graphique.js`, `js/tuto.js`, `js/fiches.js`, `js/montage-galaxia.js`, puis les modules
`js/montage.js` et `js/exercices.js`, puis `js/reseau-vue.js`, puis le petit script de signe de vie (§2).

## 2. Serveur local, cycle de vie, port

- `app.py` sert le dossier sur `http://localhost:8031` et **interdit la mise en cache** (`Cache-Control: no-store`,
  `Pragma: no-cache`, `Expires: 0`). Il fixe les types : `.js`/`.mjs` → `text/javascript`, `.json`, `.wasm`, `.woff2`.
- `profil_app.py` contient ce qui distingue l'éditeur : `PORT = 8031`, `VERSION = "V0.9"`, `NOM_APPLICATION =
  "EasyBlocGalaxia"`, `TITRE_BOITE = "EasyBloc Galaxia"`, `FENETRE_APPLICATION = True`.
- Ouverture : fenêtre **Microsoft Edge en mode application** (`msedge --app=URL --start-maximized`) si Edge est
  présent, sinon le navigateur par défaut.
- Adresses internes : `/_vie?id=X` (la page X est ouverte, appel toutes les 5 s), `/_ferme?id=X` (envoyé par
  `navigator.sendBeacon` sur `pagehide`), `/_app` (renvoie `{"app": NOM_APPLICATION, "version": VERSION}`).
- Empaqueté en exe sans console : le serveur s'arrête seul 5 s après la fermeture de la dernière page (90 s si aucune
  page ne s'est jamais connectée ; une page muette depuis 150 s est considérée fermée). Délais surchargeables par
  `EASYBLOC_DELAI_GRACE`, `EASYBLOC_DELAI_DEMARRAGE`, `EASYBLOC_DELAI_SILENCE`.
- Un second double-clic sur l'exe ne lance pas un second serveur : il interroge `/_app` sur le port et rouvre une fenêtre.
- `--sans-navigateur` (ou `EASYBLOC_SANS_FENETRE=1`) : serveur seul, sans fenêtre (serveur d'aperçu, essais).

**PIÈGE nº 1 — `python -m http.server`.** Il ne désactive pas le cache : le navigateur ressert d'anciens `.js` après une
modification et on teste la mauvaise version. Toujours `app.py`.

**PIÈGE nº 2 — le port est une donnée.** Les programmes gardés par le navigateur (`localStorage`) sont liés à l'origine
`http://localhost:8031` : changer de port fait « perdre » tous les programmes des élèves. Ne jamais changer le port.

**PIÈGE nº 3 — perdre `--sans-navigateur`.** En remplaçant `app.py`, l'option avait disparu : le serveur d'aperçu ouvrait
une fenêtre Edge à chaque démarrage. La garder.

**PIÈGE nº 4 — `allow_reuse_address` sous Windows.** À désactiver sous Windows (deux serveurs écouteraient le même port).

## 3. La carte Galaxia : ce qui est sûr et ce qui est supposé

API relevée dans le générateur public de l'éditeur officiel de Thingz (« galaxia_micropython »), faute de documentation :

```python
from thingz import led, button_a, button_b, touch_n, touch_s, touch_e, touch_w, \
    accelerometer, compass, sound, radio, temperature, display
led.set_colors(r, v, b)          # 0–255 (supposé)
led.read_light_level()
button_a.is_pressed(); button_a.was_pressed(); button_a.get_presses()
button_a.on_button_pressed(f)    # f(button)
touch_n.on_touch_touched(f)      # f(button)
accelerometer.on_gesture("shake", f)   # f(gesture) ; gestes : shake, face up, face down, left, right, up, down, freefall
accelerometer.current_gesture()
compass.heading(); compass.calibrate()
sound.set_frequency(f)
radio.send(texte); radio.receive(); radio.set_channel(n); radio.get_channel()
temperature()
display.plot.add_point(v); display.raw.Text(x, y, texte, 0xRRGGBB).show(True); display.raw.Rect(...)
```

- Écran 160 × 128 pixels (valeur du simulateur officiel ; définition réelle non vérifiée), LED RGB, boutons A et B,
  touches tactiles N, S, E, O, accéléromètre, magnétomètre, capteur de lumière, température, son, radio, Wi-Fi (ESP32).
- Broches par `machine` : `machine.Pin.P0`… Ports Grove soudés au dos : **Grove 1 = P19/P20** (bord droit vu de face),
  **Grove 2 = P7/P6** (bord gauche vu de face). Connecteur doré au format micro:bit (5 trous P0, P1, P2, 3V, GND).
- Modules MicroPython standard utilisés : `machine`, `neopixel`, `dht`, `network`, `socket`, `urequests`, `time`, `struct`.
- La carte doit porter le firmware **MicroPython** de Thingz (pas CircuitPython) : tutoriel intégré (§14).
- À vérifier sur une vraie carte (non fait) : plages réelles, signatures exactes des événements, `print()` sur l'écran,
  bus I2C sur Grove 1 (P19 = SCL, P20 = SDA supposés), `network`/`socket`/point d'accès dans le firmware Thingz.
  Écris ces hypothèses dans `ETAT_DU_PROJET.md` et ne les présente jamais comme vérifiées.

## 4. Blockly : blocs, couleurs, boîte à outils

- Blockly 13.5.1 local (champ couleur : `@blockly/field-colour`, à enregistrer par `registerFieldColour()` ; variables par `ws.getVariableMap()` ; classes CSS de la boîte à outils `blocklyToolbox…`), rendu `thrasos`, police Inter, grille 20 avec aimantation, zoom molette, corbeille.
- Couleurs (`window.EB_COULEURS`) : programme `#E8590C`, affichage `#E03131`, boutons et touches `#495057`, capteurs
  `#9C8F1E`, son `#622D86`, radio `#1864AB`, temps `#1098AD`, broches `#5C6770`, plus modules, Grove `#2B8A3E`, réseau.
- Catégories (`js/boite.js`, objet `{kind:'categoryToolbox', contents:[...]}`, sous-catégories et étiquettes
  `{kind:'label'}`) : Programme, Affichage, Boutons et touches, Capteurs, Son, Radio, Broches, Temps, Modules, Grove
  (sous-catégories par ordre alphabétique : Affichage, Bouton poussoir, Buzzer, Capteur de couleur, Capteur de gestes,
  Capteur de lumière, Détecteur de mouvement (PIR), Environnement, Horloge (RTC), Joystick, LED, Lecteur MP3, Moteurs et
  relais, Potentiomètre, Ultrason), Réseau, puis Logique, Boucles, Maths, Texte, Variables, Listes, Fonctions.
- Types de blocs Galaxia préfixés `g_` (ex. `g_au_demarrage`, `g_toujours`, `g_afficher`, `g_led_couleur`,
  `g_quand_bouton`, `g_bouton_est`, `g_quand_touche`, `g_quand_geste`, `g_temperature`, `g_lumiere`, `g_son_duree`,
  `g_radio_envoyer`, `g_radio_recu`, `g_attendre`, `g_chrono_lire`, `g_servo`, `g_np_definir`, `g_ultrason`, `g_dht`,
  `g_module_numerique`, `g_wifi_connecter`, `g_http_get`, `g_map`…) ; blocs Grove préfixés `grove_`.
- Programme de départ : `g_au_demarrage` (x 30, y 30) et `g_toujours` (x 30, y 150), **séparés** (pas enchaînés).
- Les blocs isolés (hors d'un chapeau) sont désactivés : `ws.addChangeListener(Blockly.Events.disableOrphans)`.
- Chapeaux (`window.EB_CHAPEAUX`) : `g_au_demarrage`, `g_toujours`, `g_quand_bouton`, `g_quand_touche`,
  `g_quand_geste`, `g_radio_recu`, `grove_bouton_lorsque`, `g_reseau_recu`.

## 5. Génération MicroPython (`genererPython(ws)`)

- Indentation **4 espaces** (`Blockly.Python.INDENT = '    '`).
- `importer(module)` ajoute `from thingz import <module>` dans `definitions_` ; les pilotes et fonctions d'aide vont
  aussi dans `definitions_` (une clé par pilote, pour ne pas les dupliquer).
- Assemblage dans cet ordre : imports et définitions ; fonctions des événements ; section `# Événements` (inscriptions
  `button_a.on_button_pressed(quand_bouton_a)`…) ; section `# Au démarrage` ; section `# Répéter indéfiniment` avec
  `while True:` qui contient d'abord le **sondage** (réception radio, réseau, front des boutons Grove), puis la boucle.
- Fonctions d'événement : déclarer `global` les variables du programme.
- Réception radio : `reception = radio.receive()` puis `message_radio = reception[1] if type(reception) == list else reception`.

**PIÈGE nº 5 — le module `numbers`.** Certains blocs standard de Blockly génèrent `from numbers import Number` et
`isinstance(x, Number)`, absents de MicroPython. Post-traiter le code : supprimer l'import et remplacer par
`type(x) in (int, float)`.

**PIÈGE nº 6 — sections vides.** Un corps vide doit produire `pass`, sinon le Python est invalide.

## 6. Téléversement par Web Serial (`js/serie.js`)

Chrome ou Edge uniquement (Web Serial). Comme l'éditeur officiel, on écrit le programme dans **`code.py`** :

1. `port.open({ baudRate: 115200 })` ; `\r` + Ctrl-C (`\x03`), puis Ctrl-C de nouveau, pour interrompre le
   programme en cours.
2. `\r` + Ctrl-A (`\x01`) : REPL brut ; attendre le texte `raw REPL` (3 s), puis l'invite `>`.
3. Exécuter `f = open('code.py', 'w')`, puis écrire le programme **par morceaux de 200 caractères** :
   `f.write(` + `JSON.stringify(morceau)` + `)` (un littéral de chaîne JSON est un littéral Python valide), puis
   `f.close()`. Chaque commande est suivie de Ctrl-D (`\x04`) et on attend la réponse `\x04>` (8 s) ; un texte entre
   les deux `\x04` est une erreur Python à afficher.
4. Ctrl-B (`\x02`) pour quitter le REPL brut, puis Ctrl-D : redémarrage logiciel, le programme démarre.
5. La console affiche ce que la carte écrit (`print`). Message clair si la carte ne répond pas.

Non vérifié sur une vraie carte : à présenter comme tel.

## 7. Interface (reprise de la micro:bit)

- Bandeau violet (`--couleur-bandeau: #6a2c91`, accent orange `#ff5501`) : menus Affichage / Fichier / Aide, nom du
  programme, Défaire / Refaire, capture PNG, bascules Console / Simulation / Code, sélecteur de carte, Téléverser,
  Lancer la simulation. Colonne de catégories à pastilles avec recherche de blocs.
- Thèmes clair et sombre, contraste élevé (réglage séparé), saisons, thème Météo (décor selon le temps local, après accord).
- Panneaux repliables : Code (transcription Python, pilotes repliés), Simulateur, Console (onglets Console et
  Graphique : un nombre par ligne, ou `temp:21 lum:40` pour plusieurs courbes ; export image et CSV).
- Visites guidées (Aide) : générale, console, transfert sur la carte.
- Multi-éditeur (`multi.html`) : chaque éditeur garde ses données à part ; la radio simulée passe par BroadcastChannel.
- Fichiers : Nouveau projet ; Ouvrir un programme (`.json`) ; Enregistrer (`.json`) ; Télécharger le code (`.py`).
  Format du `.json` :

```json
{ "application": "EasyBloc Galaxia", "version": 1, "nom": "station",
  "montage": { ... } , "reseau": { "appareils": [...], "liens": [...] },
  "blocks": { "languageVersion": 0, "blocks": [ ... ] } }
```

- Sauvegarde automatique dans `localStorage`, clé `eb_galaxia_programme`, même structure (nom, montage, réseau,
  blocs) ; tout accès à `localStorage` dans un `try/catch`.
- Menu Aide : visites, tutoriel « Flasher MicroPython dans la carte », aide de la simulation de réseau, version.
- Accessibilité : contraste 4,5:1, focus visible, boutons avec libellé ou `aria-label`, cibles de 32 px au moins,
  `prefers-reduced-motion` respecté. Aucune photo ni logo du fabricant (droits et marque) : dessins originaux.

## 8. Simulateur (`js/simulateur.js`)

- `genererSimulation(ws)` traduit les blocs en **JavaScript asynchrone** (indentation 2 espaces) exécuté par
  `new AsyncFunction('S', code)`. Chaque boucle commence par `await S.boucle()` (`Blockly.JavaScript.INFINITE_LOOP_TRAP`)
  pour garder la page réactive et permettre « Arrêter ». `S` est un mot réservé du générateur.
- Les événements deviennent `S.sur('bouton_a', async () => {...})` ; les chapeaux sondés vont dans la boucle principale.
- Carte dessinée en SVG (dessin original d'après la disposition de la vraie carte : écran, croix N/S/E/O, boutons A/B,
  LED, connecteur doré, ports Grove au dos), écran `canvas` 320 × 256 (160 × 128 au double), modes console / graphique /
  dessin. Panneau « Capteurs simulés » : curseurs accélération x/y/z, champ magnétique, cap, lumière, température,
  entrée analogique, distance, humidité, joystick X/Y, pression, CO₂, COV. Panneau broches et modules.
- Radio simulée : `BroadcastChannel('galaxia-radio-v1')`, filtrée par canal.
- Export : `window.EB_simulateur = { lancer(code), arreter(), initialiser, enCours(), geste(g), etat(), majBroches(),
  resumeGrove, rtc, S }` ; `S.reseauReinitialiser` est appelé à chaque réinitialisation.

**PIÈGE nº 7 — onglet en arrière-plan.** Un onglet masqué ralentit `setTimeout` à 1 s et suspend
`requestAnimationFrame` ; Blockly livre ses événements de changement par `requestAnimationFrame`. Pour tester
automatiquement, garder l'onglet visible, ou déclencher l'événement directement
(`ws.fireChangeListener(new Blockly.Events.BlockMove(bloc))`). Ne pas conclure à un bug sans vérifier cela.

## 9. Fiches « Expliquer ce bloc » (`js/fiches.js`)

- Clic droit sur un bloc > « Expliquer ce bloc » : fenêtre intégrée (`#voile-fiche`, z-index au-dessus de tout) avec
  un `<iframe>` sur `aide/<type>.html` : à quoi ça sert, ce que le bloc renvoie, comment l'utiliser, à savoir, et un
  **programme d'exemple dessiné en SVG**, avec « Remplacer mon programme » / « Ajouter à mon programme ».
  Sans fiche : la bulle d'aide du bloc.
- `window.ouvrirPageAide(chemin, titre)` ouvre une page d'aide quelconque dans la même fenêtre.
- Fabrication (`outils/fiches/`) : textes dans `fiches-galaxia.js` (+ fiches reprises de la micro:bit, converties par
  `convertirMB`), `assembler.py` produit `fiches-data.js`, `serveur-fiches.py 8042` accepte `POST /_generer-aide` et
  n'écrit que dans `aide/*.html` ; dans la page servie sur 8042, `await genererFiches(types)` charge chaque exemple dans
  l'espace de travail, fige les styles calculés du SVG et écrit la fiche. Environ 200 fiches.

## 10. Catégorie Grove (`js/grove.js`)

Principe : **reprendre tels quels** les blocs, générateurs et pilotes Grove d'EasyBloc micro:bit (afficheur 4 chiffres
TM1637, LCD, LCD RGB, OLED, barre de LED MY9221, ruban RGB, ultrasons, joystick, potentiomètre, bouton, lumière, PIR,
buzzer, relais, BMP280, SGP30, horloge DS1307, gestes PAJ7620, AHT20/DHT20, DHT11/DHT22, couleur VEML6040, SCD30/SCD41,
lecteur MP3 WT2003S, moteurs DRV8830, PCA9685). Ils écrivent du code micro:bit ; une **couche de compatibilité** ajoutée
au programme (définition `grove_compat`) le rend exécutable sur la Galaxia :

- `class _BrocheMB` : `write_digital`, `read_digital`, `write_analog` (0–1023 → `PWM.duty_u16(v * 64)`, 1 kHz),
  `set_analog_period`, `read_analog` (ADC 12 bits ramené à 0–1023), `set_pull` ; objets `pin0`, `pin1`, `pin2`, `pin6`,
  `pin7`, `pin8`, `pin12` à `pin16`, `pin19`, `pin20` sur `machine.Pin.Px`.
- `sleep(ms)`, `running_time()` ; `_NeoPixelMB` (`show` → `write`, `clear`).
- `i2c` au format micro:bit (`init`, `write`, `read`, `scan`) sur `machine.SoftI2C(scl=P19, sda=P20)` (port Grove 1).
- `uart` au format micro:bit sur `machine.UART(1, …)` ; `uart.init(115200)` sans broches ne fait rien.
- Remplacements : `utime` → `time`, `ustruct` → `struct`, ultrasons par `machine.time_pulse_us(machine.Pin(n, IN), 1, 30000)`.
- DHT11/DHT22 : l'assembleur ARM de la micro:bit ne tourne pas sur l'ESP32 → module `dht` de MicroPython, une mesure
  par seconde (DHT11) ou toutes les 2 s (DHT22), -1 si la mesure échoue.
- Ports à deux broches proposés : Grove 2 (P7/P6) **en premier** (Grove 1 porte le bus I2C), Grove 1, P0/P1, P1/P2,
  P13/P14, P15/P16.
- « lorsque le bouton poussoir … est appuyé » : sondé dans la boucle (`_grove_bouton_front(pinX)`).
- Simulation : état dans `etat.grove` (`S.d4`, `S.ecran`, `S.barre`, `S.mp3`, `S.moteurGrove`, `S.rtc`…), affiché sous
  les broches et dans le montage.

## 11. Vue montage (`js/montage.js`, module ES)

Reprise de la micro:bit : la carte Galaxia (300 × 480 unités, debout ; `CARTE = {x:360, y:20, l:280, h:230}`,
`HAUT_CARTE = CARTE.y + CARTE.h - 480`) branchée sur une carte au choix — **« Galaxia seule (ports Grove intégrés) »
par défaut**, Grove Shield v2.0, BitMaker V2, Motor:bit — avec les modules et câbles déduits des blocs (table `MODULES`
: motif de type, nom, champs de broche, pictogramme). Modules déplaçables à la souris, rangement automatique,
« Câbler automatiquement » (choisit des broches libres, préfère le fil jaune de chaque port), alertes de conflit,
état des modules en direct pendant la simulation (`window.EB_LECTEURS_MONTAGE`), appuis (`window.EB_appuiMontage`).
Places, couleurs et carte enregistrées avec le programme (clé `montage`).

**PIÈGE nº 8 — broches « P0 » contre « pin0 ».** La micro:bit écrit `pin0`, les blocs Galaxia `P0` : normaliser
(`versPin`) partout où l'on compare des broches, sinon le câblage automatique ne trouve rien.

**PIÈGE nº 9 — le bus I2C occupe Grove 1.** En « Galaxia seule », les modules I2C se branchent sur le port Grove 1 (hubs
si plusieurs) et ce port n'est plus proposé aux autres modules ; plusieurs modules I2C sur le même bus ne sont **pas**
un conflit.

**PIÈGE nº 10 — pinces cachées.** Les fils vers les trous P0/P1/P2/3V/GND se terminent par une pince crocodile
(mâchoires dentées sur le trou, manchon de la couleur du fil, étiquette de la broche). Dessinées dans le calque sous la
carte, l'image de la carte les recouvrait : les dessiner dans le calque **au-dessus** (`#montage-svg-haut`).

**PIÈGE nº 11 — câble Grove vers pinces.** Il n'a que 3 fils (signal, 3V, GND) pour une prise à 4 contacts : ne pas
exiger autant de fils que de contacts ; dessiner la fiche Grove blanche sur les 4 contacts et relier chaque fil à son
contact d'après sa couleur (jaune SIG, rouge VCC, noir GND, NC libre). Sinon les fils arrivent en vrac et se croisent.

## 12. Catégorie Réseau (`js/reseau.js`)

Programme de technologie cycle 4 (projet d'ajustement de juin 2025), « La circulation de l'information dans un réseau
informatique ». Blocs : se connecter au Wi-Fi, connecté, liste des réseaux visibles, créer un point d'accès, adresse IP
de la carte, masque / passerelle / adresse MAC, fixer l'adresse IP + masque + passerelle (à placer **avant** la
connexion), envoyer … à l'adresse IP …, quand un message réseau est reçu (chapeau), message reçu, adresse IP de
l'expéditeur, page web, chiffrer / déchiffrer avec une clé (César).

- MicroPython : `network.WLAN(STA_IF)` et `AP_IF`, `ifconfig((ip, masque, passerelle, dns))`, `scan()`,
  `config('mac')`, messages en **UDP sur le port 5005** (socket non bloquante créée à la demande, `recvfrom` sondé dans
  la boucle), `urequests` pour la page web.
- Réseau simulé : une « box » 192.168.1.1 (réseau 192.168.1.0, masque 255.255.255.0, avec Internet) pour tout nom de
  Wi-Fi, sauf ceux des points d'accès créés par une carte simulée (192.168.4.0, sans Internet). Adresse « DHCP » propre
  à chaque onglet. Cartes reliées par `BroadcastChannel('galaxia-reseau-v1')` (annonces toutes les 1,5 s, messages).
  Un message n'arrive que si l'émetteur et le destinataire sont sur le même Wi-Fi **et** dans le réseau de ce Wi-Fi.
  La console explique chaque échange et chaque perte : adresse inconnue, hors du réseau local, carte hors du réseau du
  Wi-Fi, passerelle fausse pour Internet, conflit d'adresses ; une requête web décrit le trajet carte → box (routeur) →
  Internet → serveur, en clair (HTTP) ou chiffré (HTTPS).

**PIÈGE nº 12 — faux conflit à 0.0.0.0.** Les cartes non connectées s'annoncent aussi (pour la vue Réseau) : ne
signaler un conflit d'adresses qu'entre cartes **connectées**. Et le signaler une seule fois (mémoriser qu'il a été vu).

## 13. Vue Réseau type Filius (`js/reseau-vue.js`, `css/reseau.css`)

Vue **plein écran** sous la barre d'outils, ouverte par le bouton « Réseau » de la barre du simulateur ou
Fichier > Simulation de réseau. En-tête violet : titre, bascule **Conception / Simulation**, Aide, Exemple, Tout effacer,
Fermer (Échap). Corps en trois colonnes : palette (170 px), plan SVG quadrillé, réglages (290 px) ; journal des paquets
en bas (170 px). Disposition étroite (≤ 640 px, multi-éditeur) : en-tête sur deux lignes, palette en bandeau.

- Appareils : Galaxia (violet), ordinateur, commutateur, routeur, serveur web. Modèle :
  `{ appareils: [{id, type, nom, x, y, ip, masque, passerelle, carte?, interfaces?: {idLien: {ip, masque}},
  routes?: [{reseau, masque, via}], page?}], liens: [{id, a, b}] }`. Une liaison vers une Galaxia est **Wi-Fi**
  (pointillés), sinon câble.
- Conception : ajouter (palette), déplacer (glisser), **Relier** (cliquer un appareil puis un autre), régler l'appareil
  choisi (nom ; IP / masque / passerelle d'un hôte ; IP et masque de chaque interface d'un routeur et sa table de
  routage ; page d'un serveur ; programme exécuté d'une Galaxia), champ invalide encadré de rouge, Suppr pour effacer.
- Simulation : choisir un appareil, envoyer un **ping** ou une **requête web** vers une adresse ; paquet animé de lien
  en lien (orange à l'aller, vert au retour, rouge là où il se perd) ; journal étape par étape.
- Moteur d'acheminement : domaine de diffusion = parcours à travers les commutateurs ; un hôte envoie directement si la
  destination est dans son réseau (IP & masque), sinon à sa **passerelle** (qui doit être dans son réseau et être un
  routeur) ; un routeur délivre sur un réseau relié, sinon suit la route la plus précise de sa table ; 16 routeurs au
  plus. Pannes nommées : pas d'adresse, pas relié, passerelle hors réseau, adresse absente, pas de route, conflit
  d'adresses, réponse perdue faute de route de retour.
- Réseau d'exemple : 2 Galaxia (192.168.1.10 et .11), PC (192.168.1.20), switch, routeur (192.168.1.1 / 10.0.0.1),
  serveur 10.0.0.5. Le plan est enregistré avec le programme (clé `reseau`, `window.EB_sauverTout`).
- **Programmes reliés au plan** : chaque éditeur a une étiquette (« Carte 1 », « Carte 2 » selon `?editeur=`, sinon
  « Carte principale ») ; une Galaxia du plan s'associe à une étiquette. Quand ce programme tourne, ses blocs Réseau
  passent par le plan : connexion (adresse fixée par le programme, sinon celle du plan), envoi acheminé par le moteur et
  remis à la carte associée à la Galaxia d'arrivée, page web d'un serveur du plan (par IP ou nom). L'éditeur qui
  détient le plan le publie sur `BroadcastChannel('galaxia-plan-v1')` (le plus récemment modifié fait foi) et anime les
  paquets des programmes ; les cartes en marche s'annoncent et leur configuration remplace celle du plan (affichée en
  direct, « ▶ Carte 2 » en vert). Sans plan associé, le réseau simplifié (§12) reste en place.
- API : `window.EB_reseauVue = { ouvrir, fermer, etat, restaurer, verifier, planPour, acheminerProgramme, requeteWeb,
  animerProgramme, etiquette, exemple, … }`. Chaque modification du plan émet l'événement `eb-reseau-change`.

**PIÈGE nº 13 — le redessin efface l'animation.** Un rafraîchissement périodique du plan (pour afficher les adresses en
direct) remplaçait tout le SVG, y compris le calque des paquets en cours d'animation : conserver ce calque d'un redessin
à l'autre.

**PIÈGE nº 14 — l'adresse d'une carte en marche ne change pas.** Comme un vrai appareil, une carte garde l'adresse reçue
à sa connexion : modifier le plan pendant la simulation n'a pas d'effet ; il faut arrêter puis relancer. Le dire dans
toute consigne de « panne préparée ».

**PIÈGE nº 15 — noms longs.** Ne pas tronquer « Galaxia 1 » en « Galaxia… » (le numéro disparaît) : resserrer le texte
(`textLength` + `lengthAdjust`) et ne couper qu'au-delà de 14 caractères.

## 14. Pages d'aide

- `aide/tuto-firmware.html` : « Flasher le firmware MicroPython dans la carte Galaxia » avec l'outil en ligne de Thingz
  (play.thingz.co/firmware, Chrome ou Edge) : choisir le projet **Micropython** (Circuitpython est proposé par défaut),
  garder la version la plus récente, maintenir le bouton indiqué par le dessin en branchant le câble, Appairer, Mise à
  jour, puis vérifier avec Téléverser. Copies d'écran recadrées sous le bandeau du site, repères **A à E** (des lettres,
  pas des chiffres, qui se confondraient avec les numéros d'étapes), tableau des pannes.
- `aide/vue-reseau.html` : construire, régler, simuler, pannes, programmes reliés au plan ; captures annotées A à F.

## 15. Exercices pas à pas (`js/exercices.js`, `exercices.json`)

- Moteur (repris de la micro:bit) : panneau « Mission » flottant (consigne, 3 indices progressifs, Solution,
  Recommencer, Passer), validation **automatique** à chaque modification, 1 à 3 étoiles (selon indices et solution),
  exercices déverrouillés dans l'ordre (ou accès libre), progression par élève dans `localStorage`
  (`exercices_progression_v1`), export / import, mode évaluation (3 essais, chronomètre, note sur 20, rapport CSV).
  Blocs de départ : `g_au_demarrage` + `g_toujours`.
- `exercices.json` est **fabriqué** par `outils/exercices/generer-exercices.py` (aides Python `B`, `N`, `T`, `suite`,
  `START`, `LOOP`, `QUAND`…). Chaque exercice : `id` (ne plus le changer), `titre`, `consigne`, `indices` (3), `regle`,
  `solution` (blocs), `points`, et pour la vue Réseau `depart_reseau`, `solution_reseau`, `ouvrir_reseau`.
- Règle = un bloc à trouver : `bloc` (type ou liste), `champ {NOM: valeur}`, `dans [chapeaux]`, `ancetre`, `contient`,
  `min`, `entrees {ENTREE: nombre}`, `texte_sauf`, `textes {ENTREE: expression régulière}` (adresse IP valide…) ;
  combinaisons `tous [...]`, `ou [...]` ; et `reseau {...}` vérifiée sur le plan : `appareils_min {type: n}`,
  `ping {de, vers}` et `web {de, vers}` (aller **et** retour ; `de` = nom ou `type:galaxia`), `sans_conflit`,
  `carte_associee`, `page_sauf`.
- 51 exercices en 9 niveaux : premiers pas, le temps, boutons / touches / gestes, décider et mémoriser, capteurs /
  graphique / radio, modules Grove, projets, réseaux (blocs, dont un dépannage avec programme de départ faux),
  simulation de réseau (premier réseau local, ajouter un objet connecté, panne d'adressage, programme dans le réseau,
  rôle du routeur, serveur web). Ne pas exiger une couleur exacte de LED : formuler « dans la couleur de ton choix ».

**PIÈGE nº 16 — charger des blocs ne déclenche pas la validation.** `Blockly.serialization.workspaces.load` n'émet pas
d'événement de modification : après avoir chargé une solution, appeler explicitement la vérification. Pour la vue
Réseau, écouter `eb-reseau-change`.

**PIÈGE nº 17 — tester chaque exercice.** Pour chacun : l'espace de départ (et le plan de départ) ne doit **pas** valider
la règle ; la solution doit la valider, se charger sans avertissement et produire du Python et du code de simulation.

## 16. Exécutable Windows

- `python -m PyInstaller --noconfirm app.spec` → `dist/EasyBlocGalaxia_V0.9/` (exe + `_internal/`), à distribuer
  **zippé, dossier entier**. Données embarquées : `index.html`, `multi.html`, `exercices.json`, icônes, logo,
  `readme.txt`, dossiers `js`, `css`, `lib`, `aide`. `console=False`, `upx=False`, icône `icone.ico`, propriétés
  `version_info.txt` (V0.9, Technologie Services). `dist/` et `build/` hors de git.

**PIÈGE nº 18 — exe unique.** Le mode « onefile » se décompresse dans un dossier temporaire à chaque lancement : Windows
Defender le classait comme dangereux et le supprimait. Mode dossier (« onedir »).

**PIÈGE nº 19 — exe ouvert pendant la reconstruction.** Un exe en marche verrouille `dist/` : demander de fermer la
fenêtre (le serveur s'arrête seul) avant de reconstruire ; ne jamais tuer le processus d'un utilisateur.

## 17. Méthode de travail attendue

- Toute modification visible (dessin, couleurs, disposition) : reformuler la demande, proposer **2 ou 3 maquettes** au
  choix, puis appliquer la maquette retenue. Les maquettes déjà retenues : carte dessinée réaliste (A), vue montage (A),
  icône de l'application (C : carte Galaxia avec deux blocs sur l'écran, fond violet), pinces crocodile (C : réalistes
  avec étiquette), vue Réseau (A : plein écran).
- Vérifier dans un navigateur (Chrome/Edge) après chaque lot : génération Python et JS sans erreur pour tous les blocs
  de la boîte, simulation, montage, fiches, exercices. Dire clairement ce qui n'a pas été vérifié (surtout : rien sur une
  vraie carte sans matériel).
- Tenir `ETAT_DU_PROJET.md` (architecture, choix, vérifié / non vérifié) et `readme.txt` (utilisateur) à jour.
- Ne jamais citer ni copier un éditeur concurrent par son nom dans l'interface ou la documentation ; écrire « l'éditeur
  officiel de Thingz » ou « un éditeur par blocs » si nécessaire.

## 18. Ordre de construction recommandé

1. Serveur `app.py` + page minimale avec Blockly local ; blocs cœur Galaxia, génération Python, panneau Code.
2. Simulateur (carte dessinée, écran, LED, boutons, touches, capteurs, son, radio) et téléversement Web Serial.
3. Interface complète (bandeau, thèmes, console + graphique, fichiers, sauvegarde, options, visites, multi-éditeur).
4. Blocs complémentaires (affichage dessiné, servos, Neopixel, ultrasons, DHT, Wi-Fi, HTTP).
5. Vue montage, ports Grove intégrés, câblage automatique, pinces.
6. Fiches « Expliquer ce bloc ».
7. Catégorie Grove avec couche de compatibilité (en lots : modules simples ; écrans et capteurs I2C ; MP3, moteurs, PCA9685).
8. Exercices pas à pas.
9. Catégorie Réseau et réseau simulé.
10. Vue Réseau type Filius (éditeur autonome ; programmes reliés au plan ; exercices et aide).
11. Pages d'aide (tutoriel firmware), exécutable Windows, icône.

À la fin de chaque lot : vérification dans le navigateur, mise à jour de `ETAT_DU_PROJET.md` et `readme.txt`, commit
avec un message en français qui décrit le lot.
