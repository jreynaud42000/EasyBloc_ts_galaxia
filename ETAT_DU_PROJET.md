# État du projet : EasyBloc Galaxia (V0.1, 28/11/2026)

Éditeur par blocs pour la carte programmable **Galaxia** de Thingz, sur le modèle d'EasyBloc micro:bit
(`../Easybloc_ts_microbit`). Il génère du **MicroPython** qui utilise l'API `thingz` de la carte.

## Architecture

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page : bandeau, zone de blocs, simulateur, code, console |
| `css/style.css` | Charte (bandeau orange, thème sombre par défaut, clair par `:root[data-theme="light"]`) |
| `js/blocs.js` | Blocs Galaxia, générateur MicroPython (`genererPython`), générateur du simulateur (`genererSimulation`) |
| `js/boite.js` | Boîte à outils (catégories) |
| `js/simulateur.js` | Simulation : écran paysage 320×240 (console ou graphique), LED, boutons A/B, touches N/S/E/O, capteurs, son, radio, broches |
| `js/serie.js` | Web Serial : connexion, console, téléversement dans `code.py` par REPL brut |
| `js/app.js` | Espace de travail, thèmes, fichiers (.json, export .py), sauvegarde automatique (localStorage) |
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

## Vérifié (navigateur intégré, sans carte)

- La page se charge sans erreur ; thèmes sombre et clair.
- Génération Python d'un programme utilisant tous les blocs Galaxia et les principaux blocs standard ;
  syntaxe validée par `compile()` de Python.
- Simulation : programme principal, boucle, bouton B (événement), touche N (événement), geste, réception
  radio simulée, broches, LED. Code du simulateur compilé sans erreur pour un programme varié.
- Le module `numbers` (absent de MicroPython) n'apparaît plus dans le code produit.

## À vérifier avec une vraie carte (non fait : pas de matériel)

1. Téléversement : passage en REPL brut, écriture de `code.py`, redémarrage par Ctrl-D, lancement du programme.
2. Signatures réelles des événements (`on_button_pressed`, `on_touch_touched`, `on_gesture`) et exécution des
   fonctions d'événement pendant que la boucle principale tourne.
3. Plages réelles : LED (0–255 supposé), lumière, accélération (unité ?), champ magnétique, volume.
4. Écran : `print()` en mode console, `display.plot.show()` / `display.console.show()`.
5. Broches : numéros `machine.Pin.Px`, ADC (0–4095 supposé), MLI.
6. Carte avec l'ancien micrologiciel CircuitPython : non prise en charge (blocs `machine` et `time.ticks_ms`).

## Pas encore fait (V2)

Wi-Fi, HTTP, MQTT (bibliothèques `simple_wifi`/`simple_mqtt` à copier sur la carte), sprites, Neopixel, Grove,
moteurs, robots (Maqueen, Codo), Kitronik ; pages d'aide par bloc ; version anglaise ; exercices ; exécutable.
Visuel de la carte (maquette A choisie le 28/11/2026) : dessin SVG original dans `index.html`, d'après la disposition de la
vraie carte (photo de face sur thingz.co) ; aucune photo ni logo du fabricant (droits d'auteur et marque). Écran 4:3
paysage ; définition réelle de l'écran non vérifiée.
