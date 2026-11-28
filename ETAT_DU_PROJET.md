# État du projet : EasyBloc Galaxia (V0.5, 28/11/2026)

Éditeur par blocs pour la carte programmable **Galaxia** de Thingz, sur le modèle d'EasyBloc micro:bit
(`../Easybloc_ts_microbit`). Il génère du **MicroPython** qui utilise l'API `thingz` de la carte.

## Architecture

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page : bandeau, zone de blocs, simulateur, code, console (structure et identifiants d'EasyBloc micro:bit) |
| `css/interface.css` | Feuille de style d'EasyBloc micro:bit, reprise telle quelle (commit 5a2868d) : bandeau violet, thèmes, contraste, saisons |
| `css/galaxia.css` | Ajouts propres à la Galaxia : carte dessinée, capteurs simulés, Neopixel, couleurs de la console |
| `js/bandeau.js` | Repris de bandeau.js micro:bit : saisons, coches du menu Affichage, bouton Lancer/Arrêter, puces des catégories, recherche de blocs, nom du programme, bandeau sur une ligne |
| `js/graphique.js` | Onglet Graphique de la console : traceur repris de un.js micro:bit ; exports Image et CSV |
| `js/options.js` | Panneau administrateur (Ctrl+Alt+Maj+A puis « Options ») : catégories (ordre, masquage, nom, couleur) et Aide |
| `js/tuto.js` | Visites guidées : moteur et accueil repris de tuto.js micro:bit ; visites générale, console et transfert réécrites |
| `multi.html` | Multi-éditeur radio repris de la micro:bit : deux éditeurs (?editeur=1 et 2), données séparées, radio par BroadcastChannel |
| `js/montage.js` | Vue montage reprise de la micro:bit (module ES) : Galaxia enfichée dans la Grove Shield v2.0, la BitMaker V2 ou la Motor:bit, modules et câbles d'après les blocs, zoom, « Agrandir » |
| `js/modules-dessins.js`, `js/icones.js` | Dessins des modules et icônes, copiés tels quels de la micro:bit |
| `js/montage-galaxia.js` | État des modules du montage lu dans le simulateur Galaxia (servomoteurs, LED, relais, buzzer, ruban, capteurs) |
| `js/themes.js` | Thèmes Blockly repris de un.js micro:bit (clair, sombre, contraste élevé, saisons) |
| `js/blocs.js` | Blocs Galaxia, générateur MicroPython (`genererPython`), générateur du simulateur (`genererSimulation`) |
| `js/blocs2.js` | Blocs V0.2 (modèle : boîte à outils Galaxia de Vittascience) : dessin à l'écran, compteurs d'appuis, gestes, inclinaison, servomoteurs, buzzer, Neopixel, ultrasons, DHT, modules Grove simples, Wi-Fi, HTTP, conversion d'échelle |
| `js/boite.js` | Boîte à outils (catégories) |
| `js/simulateur.js` | Simulation : écran 160 × 128 dessiné au double (console, graphique ou dessin), LED, boutons A/B, touches N/S/E/O, capteurs, son, radio, broches |
| `js/serie.js` | Web Serial : connexion, console, téléversement dans `code.py` par REPL brut |
| `js/app.js` | Espace de travail, liaisons bandeau ↔ Galaxia : menus, fichiers (.json, .py, capture .png), panneaux, console, simulation, téléversement |
| `app.py` / `lancer_projet.bat` | Serveur local sans cache, port 8031 |
| `lib/` | Blockly 10.4.3 (copie locale, plus `javascript_compressed.js`), police Inter |

## Origine de l'API

Relevée le 28/11/2026 dans le code public de play.thingz.co (générateur « galaxia_micropython » 1.0.97), car la
documentation officielle n'était pas accessible : `from thingz import led, button_a, button_b, touch_n/s/e/w,
accelerometer, compass, sound, radio, temperature, display`. Exemples : `led.set_colors(r, v, b)`,
`button_a.was_pressed()`, `button_a.on_button_pressed(f)`, `touch_n.on_touch_touched(f)`,
`accelerometer.on_gesture("shake", f)`, `compass.heading()`, `led.read_light_level()`, `sound.set_frequency(f)`,
`radio.receive()`, `display.plot.add_point(v)`. Les broches passent par `machine` (`machine.Pin.P0`, etc.).
L'éditeur officiel écrit le programme dans **code.py** par Web Serial : c'est aussi ce que fait EasyBloc.

## Blocs V0.2 (d'après Vittascience, 28/11/2026)

Repris de la boîte à outils Galaxia de fr.vittascience.com (blocs relevés, générateurs réécrits pour EasyBloc) :
`display.raw.Text(x, y, texte, 0xRRGGBB).show(True)`, `display.raw.Rect(...)`, `led.set_red(v)`, `button_a.get_presses()`,
`touch_n.get_touches()`, `accelerometer.current_gesture()`, `compass.calibrate()`. Écran : 160 × 128 pixels (valeur
utilisée par le simulateur de Vittascience). Les modules externes utilisent les modules MicroPython standard
(`machine`, `neopixel`, `dht`, `network`, `urequests`).

Non repris, car il faut copier des pilotes sur la carte : écrans LCD/OLED Grove, LED chaînables, afficheur 4 chiffres,
capteurs de gaz, BMP280, SHT, RFID, GPS, horloge RTC, Bluetooth série, UART, enregistrement de données, mail, MQTT,
ThingSpeak, page web servie par la carte, IA, exceptions. À traiter en V3 si besoin.

## Interface V0.3 (28/11/2026)

Reprise de l'interface d'EasyBloc micro:bit (session « 2. blockly_ts_microbit (fork) », dossier `Easybloc_ts_microbit`,
commit 5a2868d) : bandeau violet, menus Affichage / Fichier / Aide, nom du programme, Défaire / Refaire, Capture,
bascules Console / Simulation / Code, sélecteur de carte, Téléverser, Lancer la simulation, colonne de catégories à
pastilles avec recherche, panneau « Simulateur visuel », console en bas. Repris ensuite en V0.4 : onglet Graphique, thème Météo,
panneau Options (onglets Catégories et Aide), visites guidées, multi-éditeur radio. Repris en V0.5 : vue montage (voir plus bas). Toujours non repris : IA, exercices, langue anglaise, onglets Sous-menus et Libellés du panneau Options, export Excel.
Après une mise à jour de l'interface micro:bit, recopier `css/interface.css` et les parties de `js/bandeau.js`.

## Vue montage V0.5 (28/11/2026)

Hypothèse à confirmer sur une vraie carte : le connecteur doré de la Galaxia a le format de celui de la micro:bit (photo
de face, broches P0 à P20, robot Maqueen pris en charge par Thingz), donc elle s'enfiche dans les cartes d'extension
micro:bit. `js/montage.js` est la copie de montage.js micro:bit avec : la Galaxia (#carte, 300 × 480 unités, debout,
HAUT_CARTE = -230) à la place de la micro:bit, son connecteur sur celui de la micro:bit ; les blocs Galaxia reconnus
(MODULES, `typeVirtuel` pour g_dht et g_module_*) ; « P0 » lu comme « pin0 » ; état des modules par
`window.EB_LECTEURS_MONTAGE` et appuis par `window.EB_appuiMontage` (js/montage-galaxia.js). La carte DFR0548 n'est
proposée que par ses blocs micro:bit, absents ici. Les cartes Kitronik et le tableau « Périphériques » restent inactifs.

## Vérifié (navigateur intégré, sans carte)

- La page se charge sans erreur ; thèmes sombre et clair.
- Génération Python d'un programme utilisant tous les blocs Galaxia et les principaux blocs standard ;
  syntaxe validée par `compile()` de Python.
- Simulation : programme principal, boucle, bouton B (événement), touche N (événement), geste, réception
  radio simulée, broches, LED. Code du simulateur compilé sans erreur pour un programme varié.
- Le module `numbers` (absent de MicroPython) n'apparaît plus dans le code produit.
- V0.5 : montage d'un programme avec ruban Neopixel (P2), ultrasons (P0) et servomoteur (P1) : carte Grove Shield,
  trois modules câblés, état affiché pendant la simulation (« 1 LED allumée sur 8 », « 50 cm », « 30° ») ;
  BitMaker V2 et Motor:bit dessinées ; Galaxia seule quand aucun module n'est utilisé ; vue agrandie.
- V0.4 : graphique (41 points tracés à partir de « temp:… lum:… » et d'un nombre seul), panneau Options (masquer puis
  réafficher « Réseau »), visite guidée (étapes 0 et 1), multi-éditeur (un message envoyé sur le canal 3 par la carte 1
  est reçu par la carte 2, un message sur le canal 4 ne l'est pas ; pastilles « Carte 1 » et « Carte 2 »).
  Thème Météo : non essayé (demande l'accord et la position) ; code repris à l'identique.
- V0.3 : menus (ouverture, fermeture), thèmes clair / sombre / contraste élevé / saisons (avec les thèmes Blockly),
  Lancer / Arrêter, bascules Console et Code, recherche de blocs (« servo »), puces de couleur, téléchargement .py.
- V0.2 : les 105 blocs de la boîte à outils, assemblés en un seul programme, produisent un code Python et un code de
  simulation sans erreur ; simulation de l'écran dessiné, du ruban Neopixel, du servomoteur, de la LED et du Wi-Fi.

## À vérifier avec une vraie carte (non fait : pas de matériel)

1. Téléversement : passage en REPL brut, écriture de `code.py`, redémarrage par Ctrl-D, lancement du programme.
2. Signatures réelles des événements (`on_button_pressed`, `on_touch_touched`, `on_gesture`) et exécution des
   fonctions d'événement pendant que la boucle principale tourne.
3. Plages réelles : LED (0–255 supposé), lumière, accélération (unité ?), champ magnétique, volume.
4. Écran : `print()` en mode console, `display.plot.show()` / `display.console.show()`.
5. Broches : numéros `machine.Pin.Px`, ADC (0–4095 supposé), MLI.
6. V0.2 : affichage de `display.raw` (police, effacement), présence de `neopixel`, `dht`, `urequests` dans le
   micrologiciel, câblage des modules Grove (une broche signal par module).
7. Carte avec l'ancien micrologiciel CircuitPython : non prise en charge (blocs `machine` et `time.ticks_ms`).

## Pas encore fait (V2)

Wi-Fi, HTTP, MQTT (bibliothèques `simple_wifi`/`simple_mqtt` à copier sur la carte), sprites, Neopixel, Grove,
moteurs, robots (Maqueen, Codo), Kitronik ; pages d'aide par bloc ; version anglaise ; exercices ; exécutable.
Visuel de la carte (maquette A choisie le 28/11/2026) : dessin SVG original dans `index.html`, d'après la disposition de la
vraie carte (photo de face sur thingz.co) ; aucune photo ni logo du fabricant (droits d'auteur et marque). Écran 4:3
paysage ; définition réelle de l'écran non vérifiée.
