# Prompt de recréation à partir de zéro — EasyBloc Galaxia

> **Usage.** Copier-coller ce fichier entier dans une IA de développement. Il est **autonome** : il ne suppose aucun code
> existant. Il décrit l'application telle qu'elle est en décembre 2026 (version V0.9, Technologie Services) : ce qu'elle
> fait, comment elle est organisée, les valeurs exactes qui comptent (ports, clés, canaux, formats), les **PIÈGES**
> réellement rencontrés pendant son développement, et un ordre de construction en lots.
> Trois annexes, générées à partir du code de l'application, terminent le fichier : **A** le catalogue des 197 blocs
> (libellé, champs, code MicroPython et code de simulation produits), **B** le code MicroPython des pilotes et
> fonctions d'aide insérés dans les programmes, **C** des exemples de données (fichier programme, plan de réseau,
> exercice). Elles font foi en cas de doute sur un détail.
> Si l'IA a une fenêtre de contexte réduite, donner d'abord les sections 1 à 20, puis les annexes lot par lot.

---

## 0. Mission

Agis en développeur expert JavaScript, Blockly et MicroPython. Construis **EasyBloc Galaxia** : une application web
**locale**, sans build ni gestionnaire de paquets côté navigateur, qui permet de programmer la carte **Galaxia** de
Thingz avec des blocs, de voir la transcription **MicroPython**, de **simuler** le programme sur une carte dessinée, de
**téléverser** le programme dans la carte par Web Serial, de voir le **montage** des modules, et de servir de support de
cours de technologie au collège (cycle 4, programme français : exercices pas à pas, fiches d'aide, simulation de réseau
type Filius).

- Langue : code, commentaires, interface et documentation **en français** ; système métrique ; ton professionnel,
  précis et bienveillant. Public : élèves de 11 à 15 ans et leurs enseignants (textes courts, consignes à l'infinitif).
- Aucune dépendance distante au fonctionnement : Blockly et la police sont copiés dans `lib/`. Seuls la météo (option)
  et le flashage du firmware (site de Thingz) utilisent Internet.
- Aucune photo, aucun logo du fabricant : tous les visuels (carte, modules, icône) sont des dessins originaux.
- Accessibilité : contraste 4,5:1 au moins, focus visible, tout bouton a un libellé ou un `aria-label`, cibles de 32 px
  au moins, navigation clavier, `prefers-reduced-motion` respecté. Pas d'emoji dans l'interface (signes permis :
  ▸ ▾ ◀ ▶ ✕ ✓).
- Ne jamais citer un éditeur concurrent par son nom dans l'interface ou la documentation (écrire « l'éditeur officiel
  de Thingz » si besoin).

## 1. Architecture

Un seul dossier, servi par un petit serveur Python (§2). Fichiers `.js` chargés par `<script>` (deux modules ES).

| Fichier | Rôle |
| --- | --- |
| `index.html` | Page unique (structure §6) |
| `multi.html` | Multi-éditeur : deux `<iframe>` `index.html?editeur=1` et `?editeur=2`, séparateur déplaçable, boutons « Moitié-moitié » et « Éditeur simple » |
| `css/interface.css` | Mise en page, thèmes, contraste, saisons, menus, fenêtres |
| `css/galaxia.css` | Carte dessinée, capteurs simulés, Neopixel, broches, console |
| `css/reseau.css` | Vue Réseau (§17) |
| `js/blocs.js` | Blocs cœur, couleurs `window.EB_COULEURS`, `genererPython(ws)`, `genererSimulation(ws)`, `window.EB_CHAPEAUX` |
| `js/blocs2.js` | Blocs complémentaires (dessin, servos, Neopixel, ultrasons, DHT, modules simples, Wi-Fi, HTTP, conversion) |
| `js/grove.js` | Catégorie Grove + couche de compatibilité (§13) |
| `js/reseau.js` | Catégorie Réseau + réseau simulé (§16) |
| `js/boite.js` | Boîte à outils `window.EB_BOITE` |
| `js/options.js` | Panneau enseignant (§7) |
| `js/simulateur.js` | Simulateur, objet `S`, `window.EB_simulateur` (§10) |
| `js/serie.js` | Web Serial : connexion, console, téléversement (§9) |
| `js/themes.js` | Thèmes Blockly (clair, sombre, contraste élevé, saisons) |
| `js/icones.js` | `window.icone(nom, taille)` : icônes SVG au trait (24 × 24, `stroke="currentColor"`) |
| `js/bandeau.js` | Comportements du bandeau (§6) |
| `js/graphique.js` | Onglet Graphique de la console (§8) |
| `js/tuto.js` | Visites guidées et accueil (§7) |
| `js/app.js` | Espace de travail, menus, fichiers, panneaux, console, sauvegarde automatique |
| `js/fiches.js` | « Expliquer ce bloc », pages d'aide (§12) |
| `js/montage.js` (**module ES**) | Vue montage (§14) |
| `js/modules-dessins.js` | Dessins SVG des modules (importé par montage.js) |
| `js/montage-galaxia.js` | État en direct des modules du montage, lu dans le simulateur |
| `js/exercices.js` (**module ES**) + `exercices.json` | Exercices pas à pas (§18) |
| `js/reseau-vue.js` | Vue Réseau type Filius (§17) |
| `aide/` | Fiches `aide/<type>.html`, `style-aide.css`, logo, `tuto-firmware.html`, `vue-reseau.html` + images |
| `outils/fiches/`, `outils/exercices/` | Fabrication des fiches et de `exercices.json` (non livrés) |
| `lib/blockly/` | Blockly **13.5.1** : `blockly_compressed.js`, `blocks_compressed.js`, `python_compressed.js`, `javascript_compressed.js`, `field_colour.js`, `msg/fr.js`, `media/`, `VERSION.txt` |
| `lib/polices/` | Police Inter (`.woff2`) |
| `app.py`, `profil_app.py`, `lancer_projet.bat` | Serveur local (§2) |
| `app.spec`, `version_info.txt`, `icone.ico`, `icone.png` | Exécutable Windows (§19) |
| `readme.txt`, `ETAT_DU_PROJET.md` | Documentation utilisateur, état technique (vérifié / non vérifié) |

Ordre des scripts : Blockly (cœur, blocs, Python, JavaScript, `field_colour.js`) + `msg/fr.js`, `js/blocs.js`, `js/blocs2.js`, `js/grove.js`, `js/reseau.js`, `js/boite.js`,
`js/options.js`, `js/simulateur.js`, `js/serie.js`, `js/themes.js`, `js/icones.js`, `js/app.js`, `js/bandeau.js`,
`js/graphique.js`, `js/tuto.js`, `js/fiches.js`, `js/montage-galaxia.js`, modules `js/montage.js` et `js/exercices.js`,
`js/reseau-vue.js`, puis un script en ligne « signe de vie » (§2). Un petit script dans `<head>` applique le thème,
le contraste et la saison enregistrés **avant** le premier rendu (pas de flash).

## 2. Serveur local et cycle de vie

- `app.py` sert le dossier sur `http://localhost:8031`, **sans cache** (`Cache-Control: no-store, no-cache,
  must-revalidate`, `Pragma: no-cache`, `Expires: 0`), types fixés : `.js`/`.mjs` → `text/javascript`,
  `.json` → `application/json`, `.wasm`, `.woff2` → `font/woff2`. Serveur multi-fil, `allow_reuse_address` seulement
  hors Windows. Si le port est pris par une autre copie de la même application (réponse de `/_app`), rouvrir une
  fenêtre sur elle ; sinon essayer les 9 ports suivants.
- `profil_app.py` : `PORT = 8031`, `VERSION = "V0.9"`, `NOM_APPLICATION = "EasyBlocGalaxia"`,
  `TITRE_BOITE = "EasyBloc Galaxia"`, `FENETRE_APPLICATION = True`.
- Ouverture dans **Edge en mode application** (`msedge.exe --app=URL --start-maximized`, cherché dans Program Files et
  LOCALAPPDATA), sinon `webbrowser.open`. `--sans-navigateur` ou `EASYBLOC_SANS_FENETRE=1` : pas de fenêtre.
- Adresses internes : `GET /_vie?id=X`, `POST /_ferme?id=X` (sendBeacon), `GET /_app` → `{"app","version"}`.
- Script de page : identifiant aléatoire, `fetch('/_vie?id='+id)` au chargement, toutes les 5 s et sur `pageshow` ;
  `navigator.sendBeacon('/_ferme?id='+id)` sur `pagehide` (dans `index.html` **et** `multi.html`).
- Exécutable sans console : arrêt 5 s après la fermeture de la dernière page, 90 s si aucune page ne s'est connectée,
  page muette depuis 150 s réputée fermée (`EASYBLOC_DELAI_GRACE`, `_DEMARRAGE`, `_SILENCE`). Sans console,
  `sys.stdout`/`stderr` valent `None` : les rediriger vers `os.devnull`. Erreur fatale : `MessageBoxW`.

**PIÈGE nº 1 — `python -m http.server`** : il ne désactive pas le cache ; on teste d'anciens fichiers.
**PIÈGE nº 2 — le port est une donnée** : les programmes enregistrés par le navigateur sont liés à
`http://localhost:8031` ; changer de port les fait disparaître.
**PIÈGE nº 3 — garder `--sans-navigateur`** : sans elle, chaque serveur d'aperçu ou d'essai ouvre une fenêtre.

## 3. La carte Galaxia

API MicroPython relevée dans le générateur public de l'éditeur officiel de Thingz (pas de documentation publique) :

```python
from thingz import led, button_a, button_b, touch_n, touch_s, touch_e, touch_w, \
    accelerometer, compass, sound, radio, temperature, display
led.set_colors(r, v, b); led.set_red(v); led.read_light_level()
button_a.is_pressed(); button_a.was_pressed(); button_a.get_presses(); button_a.on_button_pressed(f)   # f(button)
touch_n.is_touched(); touch_n.was_touched(); touch_n.get_touches(); touch_n.on_touch_touched(f)       # f(button)
accelerometer.get_x(); accelerometer.on_gesture("shake", f); accelerometer.current_gesture()           # f(gesture)
compass.heading(); compass.calibrate(); compass.get_x()
sound.set_frequency(f); sound.play(); sound.stop()
radio.send(t); radio.receive(); radio.set_channel(n); radio.get_channel()
temperature()
display.plot.add_point(v); display.plot.set_y_scale(a, b)
display.raw.Text(x, y, texte, 0xRRGGBB).show(True); display.raw.Rect(x, y, l, h, 0xRRGGBB).show(True)
```

L'annexe A donne, bloc par bloc, le code exact attendu. Écran 160 × 128 ; gestes : shake, face up, face down, left,
right, up, down, freefall ; broches par `machine.Pin.P0`… ; ports Grove soudés au dos : **Grove 1 = P19/P20** (bord droit
vu de face), **Grove 2 = P7/P6** (bord gauche) ; connecteur doré au format micro:bit (trous P0, P1, P2, 3V, GND).
Le programme est écrit dans **`code.py`** (§9). La carte doit porter le firmware **MicroPython** (pas CircuitPython).
Non vérifié sur une vraie carte (à écrire dans `ETAT_DU_PROJET.md`) : plages exactes, signatures des événements,
`print()` à l'écran, bus I2C sur Grove 1, présence de `network`, `socket` et du point d'accès dans le firmware.

## 4. Blockly : réglages, couleurs, boîte à outils

- Blockly 13.5.1, rendu `thrasos`, police Inter 500, grille 20 (aimantation), zoom molette (0,3 à 3), corbeille,
  barres de défilement. Langue `msg/fr.js`.
- `Blockly.Python.INDENT = '    '` ; `Blockly.JavaScript.INDENT = '  '`.
- **Version de Blockly : 13.5.1** (décembre 2026 ; projet libre de la Raspberry Pi Foundation, licence Apache 2.0,
  documentation sur docs.blockly.com). Copier depuis le paquet npm `blockly@13.5.1` : `blockly_compressed.js`,
  `blocks_compressed.js`, `python_compressed.js`, `javascript_compressed.js`, `msg/fr.js`, `media/`, `LICENSE`. Les
  scripts compressés posent toujours `Blockly.Python` et `Blockly.JavaScript` ; écrire les générateurs dans
  `forBlock[type]`.
- **Champ couleur** : `field_colour` n'est plus dans le cœur depuis la v11. Copier `dist/index.js` du paquet
  `@blockly/field-colour` (même version) en `lib/blockly/field_colour.js`, le charger après les générateurs, appeler
  `registerFieldColour()` au début de `blocs.js`, puis remplacer l'entrée `field_colour` du registre
  (`Blockly.fieldRegistry.unregister` / `register`) par une sous-classe de `FieldColour` dont `fromJson` ajoute
  `colourOptions` (les 70 couleurs de la palette d'origine) et `colourTitles` (leurs noms **en français** : Blanc,
  Gris clair… Violet presque noir), pour les infobulles et les lecteurs d'écran.
- Priorités d'opérateurs recopiées dans deux tables locales (identiques en v10 et v13) :
  `PO = {ATOMIC:0, CALL:2.2, MULT:5, ADD:6, REL:11, AND:13, NONE:99}`,
  `JO = {ATOMIC:0, CALL:2, AWAIT:4.8, MULT:5.1, ADD:6.2, AND:13, NONE:99}`.
- La v13 apporte la navigation au clavier et la compatibilité avec les lecteurs d'écran : ne pas la désactiver.

**PIÈGE nº 18 — variables en v13** : `workspace.getAllVariables()` et `v.name` n'existent plus ; utiliser
`workspace.getVariableMap().getAllVariables()`, `v.getName()`, `v.getType()`, `v.getId()`.
**PIÈGE nº 19 — classes CSS de la boîte à outils** : en v13, racine `.blocklyToolbox`, groupe
`.blocklyToolboxCategoryGroup`, conteneur `.blocklyToolboxCategoryContainer`, ligne `.blocklyToolboxCategory`,
libellé `.blocklyToolboxCategoryLabel`, flèche `.blocklyToolboxCategoryIcon(Open|Closed)`, choix
`.blocklyToolboxSelected`. Avec les anciens noms (`blocklyToolboxDiv`, `blocklyTreeRow`…), la recherche de blocs et le
style des catégories disparaissent sans aucune erreur.

- Couleurs : programme `#E8590C`, affichage `#E03131`, boutons et touches `#495057`, capteurs `#9C8F1E`, son
  `#622D86`, radio `#1864AB`, temps `#1098AD`, broches `#5C6770`, Grove `#2B8A3E`, modules et réseau (au choix,
  contrastés), logique `#FCC419`, boucles `#FD7E14`, maths `#82C91E`.
- Boîte à outils (`{kind:'categoryToolbox', contents:[…]}`) : Programme, Affichage, Boutons et touches, Capteurs, Son,
  Radio, Broches, Temps, Modules, Grove (sous-catégories alphabétiques), Réseau, séparateur, Logique, Boucles, Maths,
  Texte, Variables (dynamique), Listes, Fonctions (dynamique). L'annexe A donne le contenu exact, avec les valeurs par
  défaut (blocs « ombre » `math_number` / `text`) et les étiquettes de groupe (`{kind:'label'}`).
- Programme de départ : `g_au_demarrage` (x 30, y 30) et `g_toujours` (x 30, y 150), **non reliés**.
- Blocs isolés désactivés : `ws.addChangeListener(Blockly.Events.disableOrphans)`.
- Chapeaux (`window.EB_CHAPEAUX`) : `g_au_demarrage`, `g_toujours`, `g_quand_bouton`, `g_quand_touche`,
  `g_quand_geste`, `g_radio_recu`, `grove_bouton_lorsque`, `g_reseau_recu`.
- Menu contextuel d'un bloc : « Expliquer ce bloc » (§12), « Câbler automatiquement » (§14).
- Recherche de blocs en haut de la colonne des catégories (résultats titrés « Catégorie · sous-catégorie »).

## 5. Génération MicroPython (`genererPython(ws)`)

1. `P.init(ws)`. Pour chaque bloc de tête activé : `g_au_demarrage` → section « Au démarrage » (désindentée) ;
   `g_toujours` → corps de boucle ; `g_quand_bouton` → `def quand_bouton_a(button):` + inscription
   `button_a.on_button_pressed(quand_bouton_a)` ; `g_quand_touche` → `touch_n.on_touch_touched(f)` ;
   `g_quand_geste` → `accelerometer.on_gesture("shake", f)` ; `g_radio_recu`, `g_reseau_recu`,
   `grove_bouton_lorsque` → code de **sondage** placé en tête de la boucle ; procédures → `blockToCode`.
2. Noms de fonctions uniques ; les fonctions d'événement déclarent `global` les variables du programme ; corps vide → `pass`.
3. Assemblage : imports et `definitions_` (pilotes) ; `# Événements` ; `# Au démarrage` ; `# Répéter indéfiniment`
   + `while True:` + sondage + boucle. Trois sauts de ligne consécutifs réduits à deux.
4. `importer(m)` → `from thingz import m` ; `importerModule(m)` → `import m`.
5. Réception radio : `reception = radio.receive()` puis
   `message_radio = reception[1] if type(reception) == list else reception`.

**PIÈGE nº 4 — le module `numbers`** : certains blocs standard génèrent `from numbers import Number` et
`isinstance(x, Number)`, absents de MicroPython. Supprimer l'import, remplacer par `type(x) in (int, float)`.

## 6. Interface

Disposition (flex) : bandeau en haut (44 px) ; dessous `#main-container` : colonne des catégories et zone de blocs
(`#blockly-wrapper`), séparateur déplaçable, panneau Simulation (`#simulator-container`), panneau Code
(`#code-container`, 24 %, 240 px mini) ; console repliable en bas. Tous les conteneurs flex : `min-width: 0;
min-height: 0` (sinon Blockly déborde) ; après tout changement de taille, `Blockly.svgResize(ws)`.

Bandeau, de gauche à droite (libellés exacts) :
- logo Technologie Services ; **Affichage ▾** (Thème : Clair, Sombre ; Contraste : Normal, Élevé ; Saison : Aucune,
  Printemps, Été, Automne, Noël, micro:bit, Météo, Salon Educatech Expo, Selon la date) ;
- **Fichier ▾** — Projet : Nouveau projet, Ouvrir un programme (.json), Enregistrer le programme (.json), Télécharger
  le code (.py) ; Apprendre : Exercices pas à pas, Simulation de réseau ; Radio : Multi-éditeur radio (2 cartes) ;
- nom du programme (cliquer pour renommer) ; Défaire (Ctrl+Z), Refaire (Ctrl+Maj+Z) ; Capture (image .png des blocs) ;
- bascules **Console**, **Simulation**, **Code** (afficher / masquer chaque panneau) ; Radio (ouvre le multi-éditeur) ;
- sélecteur « Galaxia », bouton Connecter (Web Serial), **Téléverser** ; **Lancer la simulation** (devient Arrêter) ;
- Options (caché, §7) ; **Aide ▾** : Bien démarrer, Réactiver la proposition du multi-éditeur, Visite guidée, Visite
  guidée Console, Visite guidée Transférer sur la carte, Tutoriel : flasher MicroPython dans la carte, Aide :
  simulation de réseau, version (« Galaxia V0.9 »).

Le bandeau tient sur une ligne : sous une certaine largeur, les libellés des boutons disparaissent (icônes seules,
avec `title` et `aria-label`). Couleurs : bandeau violet `#6a2c91` en thème clair (sa variante sombre en thème sombre,
noir en contraste élevé), accent orange `#ff5501` (charte Technologie Services), boutons verts `#4caa3c`.

Variables de thème (`:root`, puis `[data-theme="light"]`, `[data-contrast="high"]`, et les deux combinés) :
`--fond-page`, `--fond-chrome` (#303030 / #ececec / #000 / #fff), `--fond-chrome-profond`, `--texte-chrome`,
`--fond-saisie`, `--texte-saisie`, `--bordure-chrome`, `--fond-code`, `--texte-code`, `--couleur-bandeau`, `--accent`,
`--font: 'Inter', 'Segoe UI', Arial, sans-serif`, `--top-h: 44px`. Le contraste élevé est **orthogonal** au thème
(4 combinaisons). Une saison est une variante du thème sombre (décor et couleurs du bandeau) ; choisir le thème clair
ou le contraste élevé revient à « Aucune ». Météo : décor selon le temps local (Open-Meteo, position arrondie à 10 km,
après accord explicite). Chaque thème a son équivalent Blockly (`js/themes.js`).

Panneau Simulation : titre « Simulateur visuel » + étiquette « Galaxia » ; barre : Affichage ▾ (Simulation, Tableau,
Les deux), Carte ▾ (carte d'extension du montage, Disposition automatique), **Réseau**, Réinitialiser, Agrandir, état
(« Simulation arrêtée / en cours ») ; carte dessinée (§10) ; « Secouer la carte » ; « Voir le montage » ; volets
« Capteurs simulés » et « Gestes, radio, broches et modules ».

Panneau Code : « Transcription MicroPython », bouton Copier ; pilotes repliés (une ligne « pilote <nom> » dépliable),
coloration syntaxique simple.

Console : onglets **Console** et **Graphique** ; boutons Connecter (lire les `print` de la carte), Interrompre (Ctrl-C),
Effacer, ✕ (réduire) ; ligne de saisie + Envoyer (REPL) ; chaque ligne `.console-ligne` porte son heure (`data-t`) et sa
source (`data-src` : sim, carte, info, erreur).

Fichiers et sauvegarde : `.json` = `{application:"EasyBloc Galaxia", version:1, nom, montage, reseau, blocks}` (annexe C) ;
`.py` = code généré ; capture = PNG du SVG des blocs. Sauvegarde automatique (150 ms après chaque modification, et
toutes les secondes si le montage ou le réseau ont changé) dans `localStorage['eb_galaxia_programme']`. Chaque accès à
`localStorage` dans un `try/catch`. Multi-éditeur : clés suffixées par l'éditeur (`?editeur=N`).

## 7. Panneau enseignant, visites guidées, multi-éditeur

- **Options** : Ctrl+Alt+Maj+A affiche ou masque le bouton (simple dissuasion, pas un mot de passe ; le dire). Onglet
  Catégories : liste glissable pour réordonner, œil pour masquer, crayon pour renommer, pastille pour recolorer ;
  onglet Aide : `readme.txt` chargé par `fetch`. Réglages dans `localStorage` ; la boîte à outils est **reconstruite**
  à partir de l'original (jamais modifié en place) puis `ws.updateToolbox`.
- **Visites guidées** : bulle ancrée sur une cible avec mise en évidence (le reste assombri). Étape =
  `{titre, texte, cible (sélecteur ou fonction), avant() (préparer l'écran), attendre() (vrai quand l'action est faite →
  « Bien joué »), attendreClic (sélecteur), consigne (phrase d'action en gras), decor {menu, surligne}}`. Visites :
  générale, console, transfert sur la carte. Accueil au premier lancement : « Bienvenue… Voulez-vous le visiter ? »
  (Plus tard / Ouvrir le menu Aide / Ne plus afficher ce message).
- **Multi-éditeur** (`multi.html`) : deux éditeurs complets côte à côte, chacun avec ses données ; pastilles « Carte 1 »,
  « Carte 2 ». Au premier bloc Radio posé, proposition « Ouvrir le multi-éditeur / Plus tard / Ne plus proposer ».

## 8. Graphique de la console

Traceur sur `<canvas>`, sans bibliothèque. Il lit les lignes déjà présentes dans la console (simulateur ou carte) :
un nombre (`21.5`, ou `21,5` quand il n'y a qu'un nombre) → série « Valeur » ; un n-uplet `(12, 40, 7)`, `12,40,7` ou
`12 40 7` → « Série 1 », « Série 2 »… ; des paires `temp:21 lum:40` (ou `nom=valeur`) → une série par nom. Échelles
automatiques, légende, fenêtre « toute la mesure / les 10, 30 dernières secondes / la dernière minute », Effacer,
**Image** (PNG) et **Tableau CSV** (séparateur `;`, lisible par Excel et LibreOffice).

## 9. Téléversement par Web Serial (`js/serie.js`)

Chrome ou Edge uniquement. `navigator.serial.requestPort()`, `port.open({ baudRate: 115200 })`, lecture continue vers la
console. Téléverser :

1. `\r` + Ctrl-C (`\x03`), pause, Ctrl-C : interrompre le programme en cours.
2. `\r` + Ctrl-A (`\x01`) : REPL brut ; attendre `raw REPL` (3 s) puis `>`.
3. Commande `f = open('code.py', 'w')`, puis le code **par morceaux de 200 caractères** :
   `'f.write(' + JSON.stringify(morceau) + ')'` (un littéral JSON est un littéral Python valide), puis `f.close()`.
   Après chaque commande : Ctrl-D (`\x04`), attendre `\x04>` (8 s) ; le texte entre les deux `\x04` est une erreur à
   afficher (« Échec du téléversement : … »).
4. Ctrl-B (`\x02`) pour quitter le REPL brut, puis Ctrl-D : redémarrage, le programme démarre.
5. Barre de progression (5 %, 15 %, puis proportionnelle aux morceaux) ; messages clairs en console.

## 10. Simulateur (`js/simulateur.js`)

- `genererSimulation(ws)` produit le corps d'une fonction **asynchrone** exécutée par `new AsyncFunction('S', code)`.
  `Blockly.JavaScript.INFINITE_LOOP_TRAP = 'await S.boucle();\n'` et `addReservedWords('S')`. Les événements deviennent
  `S.sur('bouton_a', async () => {…})` (`touche_n`, `geste_shake`…) ; les chapeaux sondés vont en tête de
  `while (true) { await S.boucle(); … }`. Les appels de procédures sont `await`és.
- `S.boucle()` cède la main toutes les 15 ms ; `S.attendre(ms)` découpe l'attente ; « Arrêter » lève une exception
  interne qui termine proprement. Un gestionnaire d'événement ne s'exécute pas deux fois en même temps. Erreur →
  « Erreur dans la simulation : … » en console, puis arrêt.
- État : LED (r, v, b), mode d'écran (console / graphique / dessin), lignes, points, échelle, boutons et touches
  (appuyé, vu, nombre d'appuis), capteurs (curseurs), broches écrites et entrées, Neopixels, servos, objets dessinés,
  radio, Wi-Fi, état Grove.
- Carte dessinée en SVG (`viewBox="0 0 300 480"`, debout) : circuit noir arrondi, mention « GALAXIA » en haut à gauche,
  bouton « SYSTÈME » en haut à droite, LED RGB en haut au centre (sa couleur suit `etat.led`, avec halo), écran 4:3
  paysage (un `<canvas>` 320 × 256 posé dessus : 160 × 128 au double), croix des touches N/S/E/O (cercle à quatre
  secteurs, `data-touche`), boutons A et B jaunes à droite (`data-bouton`), connecteur doré en bas avec 5 trous
  (P0, P1, P2, 3V, GND), ports Grove blancs sur les côtés. Appui souris, tactile et clavier (Espace / Entrée).
- Capteurs simulés (curseurs, id `data-capteur`, min / max / défaut) : acc_x, acc_y, acc_z (−2000…2000 ; z = −1000),
  mag_x / y / z (−100…100 ; 20, 0, −40), cap (0…359), lumière (0…255 ; 120), température (−10…50 °C ; 21), entrée
  analogique (0…4095 ; 2048), distance ultrasons (2…400 cm ; 50), humidité (0…100 % ; 45), joystick X / Y (0…1023 ;
  512), pression (900…1100 hPa ; 1013), CO₂ (400…5000 ppm ; 420), COV (0…1000 ppb ; 0). Gestes : liste + Déclencher ;
  « Recevoir par radio » ; boutons de broches (une entrée se bascule d'un clic).
- Son : Web Audio (oscillateur, volume). Radio : `BroadcastChannel('galaxia-radio-v1')`, message
  `{id, canal, message}`, filtré par canal ; l'émetteur ignore ses propres messages.
- Export : `window.EB_simulateur = { lancer(code), arreter(), initialiser(), enCours(), geste(g), etat(), majBroches(),
  resumeGrove, rtc, S }`. À la réinitialisation, appeler `S.reseauReinitialiser()` (§16).
- Le nom de chaque méthode de `S` utilisée par les générateurs figure dans la colonne « Simulation » de l'annexe A
  (`S.afficher`, `S.led`, `S.bouton`, `S.capteur`, `S.son`, `S.radioEnvoyer`, `S.servo`, `S.npLed`, `S.d4`,
  `S.ecran`, `S.envoyerReseau`…) : implémenter chacune.

**PIÈGE nº 5 — onglet en arrière-plan** : un onglet masqué ralentit `setTimeout` (1 s) et suspend
`requestAnimationFrame`, par lequel Blockly livre ses événements de modification. Pour un test automatique : onglet
visible, ou `ws.fireChangeListener(new Blockly.Events.BlockMove(bloc))`.

## 11. Blocs : principes communs

Le catalogue complet (types, libellés, champs, entrées, forme, info-bulle, code produit) est en **annexe A**. Règles :
- types `g_…` (cœur Galaxia), `grove_…` (Grove) ; blocs standard Blockly (`controls_if`, `math_number`,
  `text_join`, `lists_create_with`, `variables_get`, `procedures_defnoreturn`…) avec leurs générateurs d'origine ;
- texte dans un bloc d'affichage : `str(...)` côté Python, `S.texte(...)` côté simulation (écriture « façon Python » :
  True / False, None, entiers sans décimale, listes entre crochets) ;
- les blocs de broches proposent P0, P1, P2, P6, P7, P8, P12, P13 (blocs cœur) ; les blocs Grove proposent leurs
  broches au format micro:bit (`pin0`…) (§13) ;
- l'info-bulle de chaque bloc est une phrase utile (unité, plage, précaution).

## 12. Fiches « Expliquer ce bloc » et pages d'aide (`js/fiches.js`)

- Clic droit > « Expliquer ce bloc » : fenêtre `#voile-fiche` (au-dessus de tout, z-index 200100), titre
  « Expliquer ce bloc : <nom> », `<iframe>` sur `aide/<type>.html`. Sans fiche : la bulle d'aide. Échap ou clic hors
  de la fenêtre pour fermer. `window.ouvrirPageAide(chemin, titre)` ouvre toute autre page d'aide.
- Une fiche : en-tête coloré (couleur de la catégorie, titre = libellé du bloc avec « … », « Bloc : <type> ») ;
  « À quoi ça sert ? » ; « Ce bloc renvoie … » (valeur) ; « Comment l'utiliser ? » et « À savoir » repliables ;
  « Exemple » : le programme d'exemple **dessiné** (SVG en ligne, styles calculés figés, police Inter) avec une
  légende ; bouton « ▶ Essayer ce programme dans EasyBloc » (dans l'éditeur : « Remplacer mon programme » / « Ajouter à
  mon programme ») ; pied avec le logo et « Modifiable : éditez ce fichier HTML ». Texte : `**mot**` = gras.
- Fabrication : données `window.FICHES = [{t, titre, sert, valeur, util:[…], savoir:[…], legende, exemple:[blocs] |
  exempleDe: type}]` ; aides d'écriture `B(type, champs, entrees)`, `V`, `N`, `T`, `S` (enchaîner), `START`, `LOOP`,
  `QUAND`, `SI`, `AFF`, `ATT`… ; un serveur d'écriture (`serveur-fiches.py 8042`, `POST /_generer-aide`, écrit
  **seulement** `aide/*.html`) ; dans la page servie, `await genererFiches(types)` charge chaque exemple dans l'espace de
  travail, sérialise le SVG avec les styles calculés figés et écrit la fiche. Environ 200 fiches.
- Pages : `aide/tuto-firmware.html` (§20) et `aide/vue-reseau.html` (§17), même gabarit, captures annotées par des
  **lettres** (A, B, C…) en pastilles orange.

## 13. Catégorie Grove (`js/grove.js`)

75 blocs (annexe A) : LED (état, luminosité), barre de LED MY9221, ruban RGB WS2813 (définir, couleur, LED n°, RVB,
luminosité), afficheur 4 chiffres TM1637, LCD 16×2 (JHD1802, I2C 0x3E), LCD RGB (0x3E + rétroéclairage 0x62), OLED
0,96″ (SSD1315, 0x3C, texte 21 × 8, police 5×7), ultrasons (cm, pouces), joystick, potentiomètre (brut, angle 0–300°,
pourcentage), bouton poussoir (dont chapeau « lorsque … est appuyé »), lumière, PIR, buzzer, relais, lecteur MP3
WT2003S (série 9600 bauds), moteurs DRV8830 (I2C, deux canaux), PCA9685 (16 servos), BMP280 (0x77), SGP30 (0x58),
horloge DS1307 (0x68), gestes PAJ7620 (0x73), AHT20/DHT20 (0x38), DHT11/DHT22, couleur VEML6040 (0x10),
SCD30 (0x61), SCD41 (0x62).

Ces blocs émettent du code **au format micro:bit** (`pin0.write_digital`, `i2c.write`, `sleep`…). Une **couche de
compatibilité** (pilote `grove_compat`, code exact en annexe B) le rend exécutable sur la Galaxia :
`class _BrocheMB` (sortie, entrée, MLI 1 kHz avec `duty_u16(v*64)`, ADC 12 bits ramené à 0–1023), objets `pin0`…
`pin20` sur `machine.Pin.Px`, `sleep(ms)`, `running_time()`, `_NeoPixelMB` (`show`→`write`, `clear`),
`i2c` sur `machine.SoftI2C(scl=P19, sda=P20)` (port Grove 1), `uart` sur `machine.UART(1, …)`.
Chaque pilote est encadré de `# >>> pilote <nom>` / `# <<< pilote <nom>` (repli dans le panneau Code).
DHT : module `dht` de MicroPython (pas d'assembleur), mesure espacée de 1 s (DHT11) ou 2 s (DHT22), −1 si échec.
Ports à deux broches : Grove 2 (P7/P6) **en premier** (Grove 1 porte le bus I2C), Grove 1, P0/P1, P1/P2, P13/P14, P15/P16.
Simulation : `etat.grove` (afficheur, écrans, barre, MP3, moteurs) affiché sous les broches et dans le montage.

## 14. Vue montage (`js/montage.js`, module ES)

But : montrer à l'élève **où brancher** chaque module de son programme. Scène en trois calques superposés :
`#montage-svg-bas` (modules, câbles), `#montage-carte` (la carte dessinée du simulateur, **déplacée** dans la scène,
jamais copiée), `#montage-svg-haut` (connecteurs, vis, **pinces crocodile**, au-dessus de la carte).

- Carte Galaxia debout (300 × 480 unités ; `CARTE = {x:360, y:20, l:280, h:230}`, `HAUT_CARTE = CARTE.y + CARTE.h − 480`).
  Choix de la carte d'extension (menu Carte, enregistré) : **« Galaxia seule (ports Grove intégrés) » par défaut**,
  Grove Shield v2.0 (4 ports : I2C, P0/P14, P1/P15, P2/P16, pastilles latérales), BitMaker V2, Motor:bit V1.6.
- Table `MODULES` : `{motif (expression sur le type de bloc), nom, champs (noms des menus de broche), picto, large?, i2c?,
  servo?}` ; « type virtuel » pour les blocs génériques (ex. `g_module_numerique#bouton`). Un module par
  (type de module, broche) trouvé dans les blocs activés.
- Branchement : broches d'un port Grove intégré (P19/P20, P7/P6) → câble Grove vers ce port ; P0/P1/P2 → câble Grove
  vers **pinces crocodile** sur les trous (+ 3V et GND) ; autre broche en « Galaxia seule » → alerte « carte d'extension
  nécessaire » ; modules I2C → port Grove 1 (hubs I2C s'il y en a plusieurs), ce port n'est plus libre pour les autres.
- Dessin : modules en colonnes à gauche, à droite et en dessous, libellés côté extérieur (nom, broche ou port, valeur
  en direct en bleu, note) ; câbles = courbes de Bézier aux coins arrondis, fils jaune (signal), blanc (2e signal),
  rouge (VCC), noir (GND) avec une ombre ; fiche Grove blanche dessinée dans la prise du module.
- Interactions : glisser un module (place enregistrée), « Disposition automatique », appui sur bouton / PIR / joystick /
  potentiomètre dessinés (agit sur le simulateur), zoom, « Agrandir » (vue par-dessus les blocs, Échap pour fermer).
- Conflits : deux modules sur la même broche ou le même port → bandeau rouge « X et Y sont sur la même broche … » +
  bouton **Câbler automatiquement** (aussi au clic droit d'un bloc) : pour chaque module mal placé, essayer les valeurs
  de ses menus de broche et garder la moins coûteuse (port Grove plutôt que pinces, fil jaune plutôt que blanc, broche
  libre) ; une seule annulation (groupe d'événements).
- État en direct pendant la simulation (`window.EB_LECTEURS_MONTAGE[vivant](g, cle)` renvoie le texte sous le module et
  anime son dessin : LED allumée, servo qui tourne, ruban, afficheur, LCD…) ; appuis (`window.EB_appuiMontage`).
- Enregistrement : places, couleurs, carte dans la clé `montage` du programme.

**PIÈGE nº 6 — « P0 » contre « pin0 »** : normaliser les broches (`versPin`) partout où on les compare.
**PIÈGE nº 7 — pinces cachées** : dessiner les pinces (mâchoires dentées sur le trou, manchon de la couleur du fil,
étiquette de la broche) dans le calque **au-dessus** de la carte, sinon son image les recouvre.
**PIÈGE nº 8 — câble à pinces** : 3 fils pour 4 contacts ; dessiner la fiche sur les 4 contacts et relier chaque fil à
son contact d'après sa couleur (jaune SIG, rouge VCC, noir GND, NC libre), sinon les fils arrivent en vrac.
**PIÈGE nº 9 — plusieurs modules I2C sur le bus** ne sont pas un conflit.

## 15. Catégorie Réseau : blocs

Programme de technologie cycle 4 (projet d'ajustement de juin 2025), partie « La circulation de l'information dans un
réseau informatique ». Blocs (annexe A) : se connecter au Wi-Fi ; connecté ; liste des réseaux visibles ; créer un point
d'accès ; adresse IP de la carte ; masque / passerelle / adresse MAC ; fixer adresse IP + masque + passerelle (avant
la connexion) ; envoyer … à l'adresse IP … ; quand un message réseau est reçu ; message réseau reçu ; adresse IP de
l'expéditeur ; contenu de la page web ; chiffrer / déchiffrer avec une clé (César, lettres non accentuées seulement).
MicroPython (annexe B) : `network.WLAN` (STA, AP), `ifconfig`, `scan`, `config('mac')`, UDP port **5005** (socket
non bloquante créée à la demande, `recvfrom` sondé dans la boucle), `urequests` (repli `requests`).

## 16. Réseau simulé (`js/reseau.js`)

- Une « box » 192.168.1.1 (réseau 192.168.1.0, masque 255.255.255.0, accès à Internet) pour tout nom de Wi-Fi, sauf
  ceux des points d'accès créés par une carte simulée (192.168.4.1, réseau 192.168.4.0, sans Internet).
- Adresse « DHCP » propre à chaque onglet (192.168.1.100 à .199) ; MAC fictive `24:0A:C4:…`.
- Cartes reliées par `BroadcastChannel('galaxia-reseau-v1')` : annonces toutes les 1,5 s
  `{type:'annonce', id, etiquette, ip, masque, passerelle, connecte, ssid, ap}`, messages
  `{type:'message', de, vers|versCarte, id, ssid, message}` ; une carte muette depuis 5 s disparaît.
- Un message n'arrive que si les deux cartes sont sur le même Wi-Fi **et** ont une adresse du réseau de ce Wi-Fi.
  Chaque échange et chaque perte est expliqué en console, préfixé « [réseau simulé] » : pas connectée, adresse
  invalide, carte hors du réseau du Wi-Fi, destination hors réseau local (la passerelle ne la connaît pas), aucune carte
  à cette adresse, conflit d'adresses (le message n'atteint qu'une carte). Requête web : trajet « carte → box (routeur)
  → Internet → serveur <hôte> (HTTP : échange en clair | HTTPS : échange chiffré) », page imitée.
- Si un plan de la vue Réseau associe la carte (§17), les blocs passent par le plan à la place.

**PIÈGE nº 10 — faux conflit à 0.0.0.0** : les cartes non connectées s'annoncent aussi ; ne signaler un conflit
qu'entre cartes connectées, et une seule fois par carte.

## 17. Vue Réseau type Filius (`js/reseau-vue.js`, `css/reseau.css`)

**Disposition** (maquette retenue) : vue plein écran sous le bandeau. En-tête violet : « Réseau », bascule
**Conception | Simulation**, Aide, Exemple, Tout effacer, Fermer (Échap). Corps en grille : palette 170 px, plan SVG
(fond quadrillé de points, défilant), réglages 290 px ; journal des paquets en bas (170 px, police à chasse fixe,
lignes numérotées). ≤ 900 px : réglages sous le plan ; ≤ 640 px (multi-éditeur) : en-tête sur deux lignes, palette en
bandeau.

**Appareils** (96 × 58, coin 10, icône blanche à gauche, nom en blanc, adresse en dessous) : Galaxia `#6a2c91`,
Ordinateur `#4d5966`, Commutateur `#0f6e56`, Routeur `#b5481f`, Serveur web `#185fa5`. Liaison vers une Galaxia :
**Wi-Fi** (pointillés) ; sinon câble. Adresses des interfaces de routeur écrites près du routeur, hors de sa boîte.

**Conception** : palette (clic = ajouter au plan, puis glisser) ; **Relier** (cliquer un appareil puis l'autre ;
Échap annule) ; clic = choisir (contour orange) ; réglages : nom ; hôte : adresse IP, masque, passerelle ; serveur :
page servie ; routeur : une fiche par liaison (« vers <appareil> » : adresse IP, masque) et table de routage (réseau,
masque, routeur suivant ; ajouter / supprimer) ; Galaxia : « Programme exécuté » (aucun, Carte principale, Carte 1,
Carte 2, cartes vues en marche) ; champ invalide encadré de rouge ; Suppr = supprimer. Un hôte n'a qu'une carte réseau.

**Simulation** : choisir un appareil ; « un ping (question-réponse) » ou « une requête web » ; adresse de destination ;
Envoyer. Paquet (rond de 9) animé de lien en lien : **orange** aller, **vert** retour, **rouge** là où il se perd ;
journal : titre en gras, étapes « aller · … » / « retour · … », résultat vert ou panne rouge.

**Moteur d'acheminement** :
- segment (domaine de diffusion) = parcours depuis une liaison à travers les commutateurs ; extrémités = hôtes et
  interfaces de routeur ;
- hôte : adresse et masque valides, relié ; destination dans son réseau (`(ip & masque)` égaux) → envoi direct, sinon
  à sa **passerelle**, qui doit être dans son réseau et être un routeur du segment ;
- routeur : destination sur un réseau relié → délivrer sur ce segment ; sinon route la plus précise (masque le plus
  long) de sa table → routeur suivant, joignable par l'une de ses interfaces ; au plus 16 routeurs ;
- ping : aller puis retour de la cible vers l'adresse de la source ; requête web : la cible doit être un serveur, qui
  répond sa page ;
- pannes nommées : « n'est relié à rien », pas d'adresse ou de masque valides, pas de passerelle, passerelle hors de
  son réseau, aucun appareil n'a l'adresse …, pas de route (ni réseau relié, ni table), conflit d'adresses, réponse
  perdue (pas de route de retour), boucle de routage.

**Réseau d'exemple** (bouton Exemple, et plan vide à l'ouverture) : Galaxia 1 192.168.1.10, Galaxia 2 192.168.1.11,
PC prof 192.168.1.20 (passerelle 192.168.1.1), Switch, Routeur (192.168.1.1 / 10.0.0.1), Serveur 10.0.0.5 (passerelle
10.0.0.1, page « Météo du jour : soleil, 21 °C »).

**Programmes reliés au plan** : étiquette de l'éditeur « Carte N » (`?editeur=N`), sinon « Carte principale ». Une
Galaxia associée à une étiquette est pilotée par ce programme : ses blocs Réseau passent par le plan (connexion :
adresse fixée par le programme, sinon celle du plan ; envoi acheminé par le moteur, remis à la carte associée à la
Galaxia d'arrivée ; page web d'un serveur du plan par IP ou nom). Le plan est publié sur
`BroadcastChannel('galaxia-plan-v1')` toutes les 2 s (`{type:'plan', de, etat, t}`, le plus récemment modifié fait
foi) ; les paquets des programmes sont animés par l'éditeur qui détient le plan (`{type:'anim', proprio, chemin, ok}`) ;
une Galaxia pilotée affiche « ▶ Carte 2 » en vert et l'adresse réellement utilisée.

API `window.EB_reseauVue` : `ouvrir`, `fermer`, `etat()`, `restaurer(plan)`, `verifier(regle)` (§18), `planPour`,
`acheminerProgramme`, `requeteWeb`, `animerProgramme`, `etiquette`, `exemple()`. Événement `eb-reseau-change` à chaque
modification. Plan enregistré avec le programme (clé `reseau`, `window.EB_sauverTout`).

**PIÈGE nº 11 — le redessin efface l'animation** : conserver le calque des paquets d'un redessin à l'autre.
**PIÈGE nº 12 — une carte en marche garde son adresse** : modifier le plan pendant la simulation n'a pas d'effet ;
arrêter puis relancer (à écrire dans toute consigne de « panne préparée »).
**PIÈGE nº 13 — noms longs** : ne pas tronquer « Galaxia 1 » en « Galaxia… » ; resserrer (`textLength`) et couper
au-delà de 14 caractères.

## 18. Exercices pas à pas (`js/exercices.js`, `exercices.json`)

- Fenêtre « Exercices pas à pas » : nom de l'élève, accès libre (tout déverrouiller), onglets Exercices et Résultats ;
  par niveau, cartes d'exercices (numéro, titre, étoiles ou « ▶ à faire », cadenas tant que le précédent n'est pas fait).
- Panneau « Mission » flottant et déplaçable (bordure orange) : niveau, consigne, indices révélés un par un
  (« Indice (n/3) »), Solution, Recommencer, Passer, Liste ; validation **automatique** 400 ms après chaque
  modification ; « ✓ Bien joué ! ★★★ » ; 3 étoiles sans indice, 2 avec un ou deux, 1 avec trois ou la solution.
- Progression par élève dans `localStorage['exercices_progression_v1']`, export / import ; mode évaluation (sans
  indice ni solution, 3 essais, chronomètre, note sur 20, rapport imprimable et CSV).
- `exercices.json` = `{titre, aide_enseignant, niveaux:[{id, titre, exercices:[…]}]}` ; exercice = `{id (stable),
  titre, consigne, indices[3], regle, solution:{blocks}, depart?, points?, depart_reseau?, solution_reseau?,
  ouvrir_reseau?}`. Fabriqué par un script Python (`outils/exercices/generer-exercices.py`) avec des aides d'écriture.
- Règle : un bloc à trouver `{bloc (type ou liste), champ {NOM: valeur}, dans [chapeaux racines], ancetre, contient
  (règle ou liste), min, entrees {ENTREE: nombre}, texte_sauf, textes {ENTREE: expression régulière}}` ;
  `tous [...]`, `ou [...]` ; `reseau {appareils_min {type: n}, ping {de, vers}, web {de, vers}, sans_conflit,
  carte_associee, page_sauf}` (de = nom d'appareil ou `type:galaxia` ; vers = IP ou nom ; ping et web = aller **et**
  retour). Exemple en annexe C.
- 51 exercices en 9 niveaux : premiers pas, le temps, boutons / touches / gestes, décider et mémoriser, capteurs /
  graphique / radio, modules Grove, projets, réseaux (blocs, dont une panne avec programme de départ faux), simulation
  de réseau (premier réseau local, ajouter un objet connecté, panne d'adressage, programme dans le réseau, rôle du
  routeur, serveur web). Ne pas exiger une couleur de LED exacte (« dans la couleur de ton choix »).

**PIÈGE nº 14 — charger ne valide pas** : `Blockly.serialization.workspaces.load` n'émet aucun événement de
modification ; après une solution chargée, relancer la vérification. Pour le plan : écouter `eb-reseau-change`.
**PIÈGE nº 15 — tester chaque exercice** : départ (blocs et plan) refusé, solution acceptée, sans avertissement, avec
un code Python et un code de simulation produits sans erreur.

## 19. Exécutable Windows

PyInstaller, **mode dossier** (`onedir`) : `dist/EasyBlocGalaxia_V0.9/` (exe + `_internal/`), distribué **zippé en
entier**. Données : `index.html`, `multi.html`, `exercices.json`, `icone.png`, `icone.ico`, logo, `readme.txt`, dossiers
`js`, `css`, `lib`, `aide`. `console=False`, `upx=False`, icône `icone.ico` (carte Galaxia de face avec deux blocs, orange
et bleu, sur l'écran, fond violet arrondi ; tailles 16 à 256), propriétés `version_info.txt` (V0.9, Technologie
Services, « Programmation de la carte Galaxia (EasyBloc) »).

**PIÈGE nº 16 — exe unique** : le mode « onefile » se décompresse à chaque lancement ; Windows Defender le supprimait.
**PIÈGE nº 17 — exe ouvert** : il verrouille `dist/` ; faire fermer la fenêtre avant de reconstruire, ne jamais tuer le
processus d'un utilisateur.

## 20. Tutoriel « Flasher MicroPython dans la carte Galaxia »

Page `aide/tuto-firmware.html` (menu Aide) : pourquoi (EasyBloc produit du MicroPython) ; il faut la carte, un câble
USB de données, Chrome ou Edge, Internet. Étapes : ouvrir l'outil en ligne de Thingz (play.thingz.co/firmware) ;
choisir le projet **Micropython** (Circuitpython est présélectionné) ; garder la version la plus récente ; maintenir le
bouton indiqué par le dessin de la page en branchant le câble ; **Appairer** (fenêtre du navigateur : choisir la carte,
Connexion) ; **Mise à jour** ; vérifier avec Téléverser dans EasyBloc (fermer d'abord l'onglet de Thingz). Tableau des
pannes (navigateur incompatible, aucune carte proposée, plusieurs cartes, mise à jour interrompue). Copies d'écran
recadrées sous le bandeau du site, repères A à E.

## 21. Méthode de travail

- Toute modification visible : reformuler, proposer 2 ou 3 maquettes, appliquer celle choisie. Choix déjà faits :
  carte réaliste dessinée, vue montage en colonne et « Agrandir », icône (carte + blocs), pinces réalistes avec
  étiquette, vue Réseau plein écran.
- Après chaque lot : vérifier dans Chrome ou Edge (tous les blocs de la boîte assemblés produisent du Python et du JS
  sans erreur ; simulation ; montage ; fiches ; exercices), mettre à jour `ETAT_DU_PROJET.md` (vérifié / **non
  vérifié**, hypothèses sur la carte) et `readme.txt`, faire un commit en français.
- Ne jamais présenter comme vérifié ce qui n'a pas été essayé sur une vraie carte.

## 22. Ordre de construction (lots)

1. `app.py` + `profil_app.py` ; page avec Blockly local ; blocs cœur (annexe A : Programme, Affichage, Boutons et
   touches, Capteurs, Son, Radio, Broches, Temps) ; `genererPython` ; panneau Code.
2. Simulateur (carte dessinée, écran, LED, boutons, touches, capteurs, son, radio) ; téléversement Web Serial ; console.
3. Interface complète : bandeau, thèmes, contraste, saisons, fichiers, sauvegarde, graphique, options, visites,
   multi-éditeur.
4. Blocs Modules (servos, Neopixel, ultrasons, DHT, modules simples) et Wi-Fi / HTTP.
5. Vue montage (Galaxia seule, Grove Shield, BitMaker, Motor:bit), câblage automatique, pinces.
6. Fiches « Expliquer ce bloc » et leur générateur.
7. Grove : couche de compatibilité (annexe B), puis modules simples, écrans et capteurs I2C, MP3 / moteurs / PCA9685.
8. Exercices pas à pas (niveaux 1 à 7).
9. Catégorie Réseau et réseau simulé ; niveau 8.
10. Vue Réseau : éditeur autonome ; programmes reliés au plan ; niveau 9 et page d'aide.
11. Tutoriel firmware, icône, exécutable Windows.

---

## Annexe A — Catalogue des blocs (boîte à outils, dans l'ordre)

Généré en exécutant Blockly et les générateurs de l'application. Pour chaque bloc : type, libellé tel qu'il s'affiche avec ses valeurs par défaut (« ? » = entrée vide), forme (chapeau, instruction, valeur et type), champs (menus : valeurs internes séparées par « | »), entrées, info-bulle, code MicroPython produit (« ⏎ » = saut de ligne ; les pilotes nommés sont en annexe B), code produit pour le simulateur. Les catégories Variables et Fonctions sont les catégories dynamiques standard de Blockly. Les chapeaux n'ont pas de code propre : genererPython les assemble (§5) ; voir les programmes complets de l'annexe C.


### Programme

- **`g_au_demarrage`** — au démarrage ? · *chapeau*
  - entrées : DO
  - info-bulle : Exécuté une seule fois, quand la carte démarre.
- **`g_toujours`** — répéter indéfiniment ? · *chapeau*
  - entrées : DO
  - info-bulle : Exécuté en boucle, après « au démarrage ».
*— Écran —*


### Affichage

- **`g_afficher`** — afficher “ Bonjour ! ” · *instruction*
  - entrées : VALUE
  - info-bulle : Écrit une ligne sur l'écran de la carte (mode console).
  - Python : `print('Bonjour !')`
  - simulation : `S.afficher('Bonjour !');`
- **`g_afficher_texte_valeur`** — afficher “ valeur : ” 0 · *instruction*
  - entrées : TEXTE, VALEUR
  - info-bulle : Écrit le texte puis la valeur sur une même ligne.
  - Python : `print(str('valeur :') + ' ' + str(0))`
  - simulation : `S.afficher(S.texte('valeur :') + ' ' + S.texte(0));`
- **`g_effacer`** — effacer l'écran · *instruction*
  - Python : `effacer_ecran()`
  - imports / pilotes : def_effacer
  - simulation : `S.effacer();`
- **`g_mode_ecran`** — mettre l'écran en mode console (texte) · *instruction*
  - champs : MODE = console \| plot
  - Python : `display.console.show()`
  - imports / pilotes : from thingz import display
  - simulation : `S.mode('console');`
- **`g_graph_point`** — ajouter le point 50 au graphique · *instruction*
  - entrées : VALUE
  - Python : `display.plot.add_point(50)`
  - imports / pilotes : from thingz import display
  - simulation : `S.point(50);`
- **`g_graph_echelle`** — échelle du graphique de 0 à 100 · *instruction*
  - entrées : MIN, MAX
  - Python : `display.plot.set_y_scale(0, 100)`
  - imports / pilotes : from thingz import display
  - simulation : `S.echelle(0, 100);`
*— Dessin (160 × 128 pixels) —*

- **`g_ecran_texte_xy`** — écrire “ Galaxia ” en x 10 y 10 couleur #f00 · *instruction*
  - champs : COULEUR = couleur « #rrggbb » (champ field_colour, palette de 70 couleurs)
  - entrées : TEXTE, X, Y
  - info-bulle : Écran de 160 × 128 pixels ; (0, 0) en haut à gauche.
  - Python : `display.raw.Text(10, 10, str('Galaxia'), 0xFF0000).show(True)`
  - imports / pilotes : from thingz import display
  - simulation : `S.ecranTexte(S.texte('Galaxia'), 10, 10, '#ff0000');`
- **`g_ecran_rectangle`** — rectangle x 10 y 30 largeur 60 hauteur 20 couleur #f00 · *instruction*
  - champs : COULEUR = couleur « #rrggbb » (champ field_colour, palette de 70 couleurs)
  - entrées : X, Y, L, H
  - info-bulle : Rectangle plein sur l'écran de 160 × 128 pixels.
  - Python : `display.raw.Rect(10, 30, 60, 20, 0xFF0000).show(True)`
  - imports / pilotes : from thingz import display
  - simulation : `S.ecranRect(10, 30, 60, 20, '#ff0000');`
*— LED couleur —*

- **`g_led_couleur`** — allumer la LED en #f00 · *instruction*
  - champs : COULEUR = couleur « #rrggbb » (champ field_colour, palette de 70 couleurs)
  - Python : `led.set_colors(255, 0, 0)`
  - imports / pilotes : from thingz import led
  - simulation : `S.led(255, 0, 0);`
- **`g_led_rvb`** — allumer la LED rouge 255 vert 0 bleu 0 · *instruction*
  - entrées : R, G, B
  - info-bulle : Chaque valeur de 0 à 255.
  - Python : `led.set_colors(255, 0, 0)`
  - imports / pilotes : from thingz import led
  - simulation : `S.led(255, 0, 0);`
- **`g_led_composante`** — régler la composante rouge de la LED à 255 · *instruction*
  - champs : COMP = red \| green \| blue
  - entrées : VALEUR
  - Python : `led.set_red(255)`
  - imports / pilotes : from thingz import led
  - simulation : `S.ledComposante('red', 255);`
- **`g_led_eteindre`** — éteindre la LED · *instruction*
  - Python : `led.set_colors(0, 0, 0)`
  - imports / pilotes : from thingz import led
  - simulation : `S.led(0, 0, 0);`
- **`g_led_lire`** — composante rouge de la LED · *valeur (Number)*
  - champs : COMP = red \| green \| blue
  - Python : `led.get_red()`
  - imports / pilotes : from thingz import led
  - simulation : `S.ledLire('red')`
*— Boutons A et B —*


### Boutons et touches

- **`g_quand_bouton`** — quand le bouton A est appuyé ? · *chapeau*
  - champs : BOUTON = a \| b
  - entrées : DO
- **`g_bouton_est`** — bouton A est appuyé · *valeur (Boolean)*
  - champs : BOUTON = a \| b \| ab; ETAT = is_ \| was_
  - info-bulle : « a été appuyé » : vrai une seule fois après chaque appui.
  - Python : `button_a.is_pressed()`
  - imports / pilotes : from thingz import button_a
  - simulation : `S.bouton('a', 'is_')`
- **`g_nb_appuis`** — nombre d'appuis sur le bouton A · *valeur (Number)*
  - champs : BOUTON = a \| b
  - info-bulle : Nombre d'appuis depuis la dernière lecture.
  - Python : `button_a.get_presses()`
  - imports / pilotes : from thingz import button_a
  - simulation : `S.appuis('a')`
*— Touches sensitives —*

- **`g_quand_touche`** — quand la touche haut (N) est touchée ? · *chapeau*
  - champs : TOUCHE = n \| s \| e \| w
  - entrées : DO
- **`g_touche_est`** — touche haut (N) est touchée · *valeur (Boolean)*
  - champs : TOUCHE = n \| s \| e \| w; ETAT = is_ \| was_
  - Python : `touch_n.is_touched()`
  - imports / pilotes : from thingz import touch_n
  - simulation : `S.touche('n', 'is_')`
- **`g_nb_touches`** — nombre de contacts sur la touche haut (N) · *valeur (Number)*
  - champs : TOUCHE = n \| s \| e \| w
  - Python : `touch_n.get_touches()`
  - imports / pilotes : from thingz import touch_n
  - simulation : `S.contacts('n')`

### Capteurs

- **`g_acceleration`** — accélération selon x · *valeur (Number)*
  - champs : AXE = x \| y \| z
  - Python : `accelerometer.get_x()`
  - imports / pilotes : from thingz import accelerometer
  - simulation : `S.capteur('acc_x')`
- **`g_inclinaison`** — inclinaison avant-arrière (tangage) (°) · *valeur (Number)*
  - champs : AXE = pitch \| roll
  - info-bulle : Angle calculé à partir de l'accéléromètre.
  - Python : `math.degrees(math.atan2(accelerometer.get_y(), -accelerometer.get_z()))`
  - imports / pilotes : from thingz import accelerometer, import math
  - simulation : `S.inclinaison('pitch')`
- **`g_quand_geste`** — quand la carte est secouée ? · *chapeau*
  - champs : GESTE = shake \| face up \| face down \| left \| right \| up \| down \| freefall
  - entrées : DO
- **`g_geste_est`** — la carte est secouée · *valeur (Boolean)*
  - champs : GESTE = shake \| face up \| face down \| left \| right \| up \| down \| freefall
  - Python : `accelerometer.current_gesture() == 'shake'`
  - imports / pilotes : from thingz import accelerometer
  - simulation : `(S.gesteActuel() === 'shake')`
- **`g_champ_magnetique`** — champ magnétique selon x · *valeur (Number)*
  - champs : AXE = x \| y \| z
  - Python : `compass.get_x()`
  - imports / pilotes : from thingz import compass
  - simulation : `S.capteur('mag_x')`
- **`g_cap`** — cap de la boussole (°) · *valeur (Number)*
  - Python : `compass.heading()`
  - imports / pilotes : from thingz import compass
  - simulation : `S.capteur('cap')`
- **`g_boussole_calibrer`** — calibrer la boussole · *instruction*
  - Python : `compass.calibrate()`
  - imports / pilotes : from thingz import compass
  - simulation : `S.afficherInfo('Calibration de la boussole (simulée).');`
- **`g_lumiere`** — niveau de lumière · *valeur (Number)*
  - Python : `led.read_light_level()`
  - imports / pilotes : from thingz import led
  - simulation : `S.capteur('lumiere')`
- **`g_temperature`** — température (°C) · *valeur (Number)*
  - Python : `temperature()`
  - imports / pilotes : from thingz import temperature
  - simulation : `S.capteur('temperature')`

### Son

- **`g_son_duree`** — jouer (note do) Hz pendant 500 ms · *instruction*
  - entrées : FREQ, DUREE
  - Python : `sound.set_frequency(262) ⏎ time.sleep((500) / 1000) ⏎ sound.set_frequency(0)`
  - imports / pilotes : from thingz import sound, import time
  - simulation : `await S.sonDuree(262, 500);`
- **`g_son`** — jouer 440 Hz en continu · *instruction*
  - entrées : FREQ
  - Python : `sound.set_frequency(440)`
  - imports / pilotes : from thingz import sound
  - simulation : `S.son(440);`
- **`g_son_arreter`** — arrêter le son · *instruction*
  - Python : `sound.set_frequency(0)`
  - imports / pilotes : from thingz import sound
  - simulation : `S.son(0);`
- **`g_son_volume`** — régler le volume à 50 % · *instruction*
  - entrées : VOLUME
  - Python : `sound.set_volume(50)`
  - imports / pilotes : from thingz import sound
  - simulation : `S.volume(50);`
- **`g_note`** — note do · *valeur (Number)*
  - champs : NOTE = 262 \| 277 \| 294 \| 311 \| 330 \| 349 \| 370 \| 392 \| 415 \| 440 \| 466 \| 494 \| 523
  - info-bulle : Fréquence de la note, en hertz.
  - Python : `262`
  - simulation : `262`

### Radio

- **`g_radio_envoyer`** — envoyer par radio “ bonjour ” · *instruction*
  - entrées : VALUE
  - Python : `radio.send(str('bonjour'))`
  - imports / pilotes : from thingz import radio
  - simulation : `S.radioEnvoyer('bonjour');`
- **`g_radio_recu`** — quand un message radio est reçu ? · *chapeau*
  - entrées : DO
  - info-bulle : Le texte reçu est donné par le bloc « message radio reçu ».
- **`g_radio_message`** — message radio reçu · *valeur*
  - Python : `message_radio`
  - imports / pilotes : message_radio
  - simulation : `S.messageRadio`
- **`g_radio_canal`** — choisir le canal radio 1 · *instruction*
  - entrées : CANAL
  - Python : `radio.set_channel(1)`
  - imports / pilotes : from thingz import radio
  - simulation : `S.radioCanal(1);`
- **`g_radio_lire_canal`** — canal radio · *valeur (Number)*
  - Python : `radio.get_channel()`
  - imports / pilotes : from thingz import radio
  - simulation : `S.canalRadio`

### Broches

- **`g_broche_ecrire`** — mettre la broche P0 à vrai · *instruction*
  - champs : BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20
  - entrées : ETAT
  - Python : `machine.Pin(machine.Pin.P0, machine.Pin.OUT).value(1 if True else 0)`
  - imports / pilotes : import machine
  - simulation : `S.brocheEcrire('P0', true);`
- **`g_broche_lire`** — état logique de la broche P0 · *valeur (Number)*
  - champs : BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20
  - Python : `machine.Pin(machine.Pin.P0, machine.Pin.IN).value()`
  - imports / pilotes : import machine
  - simulation : `S.brocheLire('P0')`
- **`g_broche_analogique`** — valeur analogique de la broche P0 · *valeur (Number)*
  - champs : BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20
  - info-bulle : Nombre entre 0 et 4095.
  - Python : `machine.ADC(machine.Pin(machine.Pin.P0), atten=machine.ADC.ATTN_11DB).read()`
  - imports / pilotes : import machine
  - simulation : `S.brocheAnalogique('P0')`
- **`g_tension`** — tension sur la broche P0 (V) · *valeur (Number)*
  - champs : BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20
  - Python : `machine.ADC(machine.Pin(machine.Pin.P0), atten=machine.ADC.ATTN_11DB).read() * 3.6 / 4095`
  - imports / pilotes : import machine
  - simulation : `(S.brocheAnalogique('P0') * 3.6 / 4095)`
- **`g_broche_pwm`** — MLI sur la broche P0 rapport cyclique 50 % · *instruction*
  - champs : BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20
  - entrées : RAPPORT
  - info-bulle : Modulation de largeur d'impulsion à 50 Hz, rapport cyclique de 0 à 100 %.
  - Python : `regler_mli(machine.Pin.P0, 50)`
  - imports / pilotes : import machine, mli_base, def_pwm
  - simulation : `S.mli('P0', 50);`
- **`g_mli_arreter`** — arrêter la MLI sur la broche P0 · *instruction*
  - champs : BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20
  - Python : `if machine.Pin.P0 in _sorties_mli: ⏎     _sorties_mli.pop(machine.Pin.P0).deinit()`
  - imports / pilotes : import machine, mli_base
  - simulation : `S.mliArreter('P0');`

### Temps

- **`g_attendre`** — attendre 1 seconde(s) · *instruction*
  - champs : UNITE = s \| ms
  - entrées : TEMPS
  - Python : `time.sleep(1)`
  - imports / pilotes : import time
  - simulation : `await S.attendre((1) * 1000);`
- **`g_attendre_jusqua`** — attendre jusqu'à ? · *instruction*
  - entrées : COND
  - Python : `while not (True): ⏎     time.sleep(0.01)`
  - imports / pilotes : import time
  - simulation : `while (!(true)) { ⏎   await S.attendre(10); ⏎ }`
- **`g_chrono_demarrer`** — remettre le chronomètre à zéro · *instruction*
  - Python : `_chrono[0] = time.ticks_ms()`
  - imports / pilotes : import time, chrono
  - simulation : `S.chronoZero();`
- **`g_chrono_lire`** — temps du chronomètre en secondes · *valeur (Number)*
  - champs : UNITE = s \| ms
  - Python : `time.ticks_diff(time.ticks_ms(), _chrono[0]) / 1000`
  - imports / pilotes : import time, chrono
  - simulation : `S.chrono('s')`
*— Moteurs et son —*


### Modules

- **`g_servo`** — servomoteur sur P0 angle 90 ° · *instruction*
  - champs : BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20
  - entrées : ANGLE
  - info-bulle : Angle de 0 à 180°.
  - Python : `regler_servo(machine.Pin.P0, 0.5 + max(0, min(180, 90)) / 90)`
  - imports / pilotes : import machine, mli_base, def_servo
  - simulation : `S.servo('P0', 90);`
- **`g_servo_continu`** — servomoteur à rotation continue sur P0 vitesse 50 % · *instruction*
  - champs : BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20
  - entrées : VITESSE
  - info-bulle : Vitesse de -100 % à 100 % ; 0 arrête le moteur.
  - Python : `regler_servo(machine.Pin.P0, 1.5 + max(-100, min(100, 50)) / 200)`
  - imports / pilotes : import machine, mli_base, def_servo
  - simulation : `S.servoContinu('P0', 50);`
- **`g_buzzer`** — buzzer sur P0 jouer (note do) Hz pendant 500 ms · *instruction*
  - champs : BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20
  - entrées : FREQ, DUREE
  - Python : `jouer_buzzer(machine.Pin.P0, 262, 500)`
  - imports / pilotes : import time, import machine, def_buzzer
  - simulation : `await S.buzzer('P0', 262, 500);`
*— Ruban de LED Neopixel —*

- **`g_np_definir`** — ruban Neopixel sur P0 de 8 LED · *instruction*
  - champs : BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20
  - entrées : N
  - info-bulle : À placer dans « au démarrage », avant les autres blocs Neopixel.
  - Python : `ruban_P0 = neopixel.NeoPixel(machine.Pin(machine.Pin.P0), int(8))`
  - imports / pilotes : import neopixel, import machine
  - simulation : `S.npDefinir('P0', 8);`
- **`g_np_led`** — Neopixel sur P0 allumer la LED n° 0 en #f00 · *instruction*
  - champs : BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20; COULEUR = couleur « #rrggbb » (champ field_colour, palette de 70 couleurs)
  - entrées : INDEX
  - info-bulle : Les LED sont numérotées à partir de 0.
  - Python : `ruban_P0[int(0)] = (255, 0, 0) ⏎ ruban_P0.write()`
  - imports / pilotes : import neopixel
  - simulation : `S.npLed('P0', 0, '#ff0000');`
- **`g_np_tout`** — Neopixel sur P0 allumer tout en #f00 · *instruction*
  - champs : BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20; COULEUR = couleur « #rrggbb » (champ field_colour, palette de 70 couleurs)
  - Python : `ruban_P0.fill((255, 0, 0)) ⏎ ruban_P0.write()`
  - imports / pilotes : import neopixel
  - simulation : `S.npTout('P0', '#ff0000');`
- **`g_np_eteindre`** — Neopixel sur P0 tout éteindre · *instruction*
  - champs : BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20
  - Python : `ruban_P0.fill((0, 0, 0)) ⏎ ruban_P0.write()`
  - imports / pilotes : import neopixel
  - simulation : `S.npTout('P0', '#000000');`
*— Capteurs —*

- **`g_ultrason`** — distance mesurée par le capteur à ultrasons sur P0 (cm) · *valeur (Number)*
  - champs : BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20
  - info-bulle : Capteur Grove à une broche ; -1 si aucun écho.
  - Python : `distance_ultrason(machine.Pin.P0)`
  - imports / pilotes : import time, import machine, def_ultrason
  - simulation : `S.capteur('distance')`
- **`g_dht`** — température (°C) du capteur DHT11 sur P0 · *valeur (Number)*
  - champs : GRANDEUR = t \| h; MODELE = DHT11 \| DHT22; BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20
  - info-bulle : Une mesure au plus par seconde (DHT11) ou toutes les 2 s (DHT22).
  - Python : `mesure_dht(dht11_P0, 't')`
  - imports / pilotes : import dht, import machine, obj_dht11_P0, def_dht
  - simulation : `S.capteur('temperature')`
- **`g_module_numerique`** — état du module bouton sur P0 · *valeur (Number)*
  - champs : MODULE = bouton \| interrupteur \| mouvement \| inclinaison \| ligne; BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20
  - info-bulle : 0 ou 1.
  - Python : `machine.Pin(machine.Pin.P0, machine.Pin.IN).value()`
  - imports / pilotes : import machine
  - simulation : `S.brocheLire('P0')`
- **`g_module_analogique`** — valeur du module potentiomètre sur P0 · *valeur (Number)*
  - champs : MODULE = potentiometre \| lumiere \| son \| sol; BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20
  - info-bulle : Nombre entre 0 et 4095.
  - Python : `machine.ADC(machine.Pin(machine.Pin.P0), atten=machine.ADC.ATTN_11DB).read()`
  - imports / pilotes : import machine
  - simulation : `S.brocheAnalogique('P0')`
*— Sorties —*

- **`g_module_sortie`** — mettre le module LED sur P0 à vrai · *instruction*
  - champs : MODULE = led \| relais \| vibreur; BROCHE = P0 \| P1 \| P2 \| P6 \| P7 \| P8 \| P12 \| P13 \| P14 \| P15 \| P16 \| P19 \| P20
  - entrées : ETAT
  - Python : `machine.Pin(machine.Pin.P0, machine.Pin.OUT).value(1 if True else 0)`
  - imports / pilotes : import machine
  - simulation : `S.brocheEcrire('P0', true);`
*— Afficheur 4 digits —*


### Grove > Affichage

- **`grove_4d_definir`** — définir l'afficheur 4 digits : CLK P0 DIO P0 · *instruction*
  - champs : CLK = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20; DIO = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20
  - info-bulle : Facultatif : sans ce bloc, CLK est pris sur P0 et DIO sur P1.
  - Python : `_grove_objets["afficheur"] = _Afficheur4(pin0, pin0)`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_tm1637
  - simulation : `S.d4('effacer');`
- **`grove_4d_nombre`** — afficher le nombre 0 · *instruction*
  - entrées : VALEUR
  - Python : `_grove_afficheur().nombre(0)`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_tm1637
  - simulation : `S.d4('nombre', 0);`
- **`grove_4d_chiffre`** — afficher le chiffre 0 à la position 0 · *instruction*
  - entrées : VALEUR, POSITION
  - Python : `_grove_afficheur().chiffre(0, 0)`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_tm1637
  - simulation : `S.d4('chiffre', 0, 0);`
- **`grove_4d_points`** — allumer les deux points · *instruction*
  - champs : ETAT = True \| False
  - Python : `_grove_afficheur().points(True)`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_tm1637
  - simulation : `S.d4('points', true);`
- **`grove_4d_luminosite`** — luminosité de l'afficheur à 7 · *instruction*
  - entrées : NIVEAU
  - info-bulle : De 0 (le plus faible) à 7 (le plus fort).
  - Python : `_grove_afficheur().luminosite(7)`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_tm1637
  - simulation : `S.d4('luminosite', 7);`
- **`grove_4d_effacer`** — effacer l'afficheur · *instruction*
  - Python : `_grove_afficheur().effacer()`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_tm1637
  - simulation : `S.d4('effacer');`
*— Écran LCD 16x2 —*

- **`grove_lcd_init`** — initialiser l'écran LCD 16x2 · *instruction*
  - info-bulle : Adresse I²C 0x3E. Facultatif : l'écran s'initialise à la première utilisation.
  - Python : `_grove_objets["lcd"] = _EcranLCD()`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_lcd1602
  - simulation : `S.ecran('lcd', 'effacer');`
- **`grove_lcd_texte`** — LCD : afficher “ Bonjour ” en x 0 y 0 · *instruction*
  - entrées : TEXTE, X, Y
  - info-bulle : x de 0 à 15, y de 0 à 1.
  - Python : `_grove_lcd().texte(str('Bonjour'), 0, 0)`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_lcd1602
  - simulation : `S.ecran('lcd', 'texte', S.texte('Bonjour'), 0, 0);`
- **`grove_lcd_effacer`** — LCD : effacer · *instruction*
  - Python : `_grove_lcd().effacer()`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_lcd1602
  - simulation : `S.ecran('lcd', 'effacer');`
- **`grove_lcd_alimenter`** — LCD : allumer l'affichage · *instruction*
  - champs : ETAT = allumer \| eteindre
  - info-bulle : Masque ou affiche les caractères. Le rétroéclairage de cet écran monochrome reste allumé en permanence : il ne se commande pas.
  - Python : `_grove_lcd().allumer()`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_lcd1602
  - simulation : `S.ecran('lcd', 'allume', true);`
*— Écran LCD 16x2 RGB (rétroéclairage couleur) —*

- **`grove_lcdrgb_init`** — initialiser l'écran LCD RGB (V4.0) · *instruction*
  - info-bulle : Grove LCD RGB Backlight V4.0 (JHD1313M3) : texte à l'adresse I²C 0x3E, rétroéclairage à 0x62, alimentation 5 V. Facultatif : l'écran s'initialise à la première utilisation (fond blanc).
  - Python : `_grove_objets["lcdrgb"] = _EcranLCDRGB()`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_lcdrgb
  - simulation : `S.ecran('lcdrgb', 'effacer');`
- **`grove_lcdrgb_texte`** — LCD RGB : afficher “ Bonjour ” en x 0 y 0 · *instruction*
  - entrées : TEXTE, X, Y
  - info-bulle : x de 0 à 15, y de 0 à 1.
  - Python : `_grove_lcdrgb().texte(str('Bonjour'), 0, 0)`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_lcdrgb
  - simulation : `S.ecran('lcdrgb', 'texte', S.texte('Bonjour'), 0, 0);`
- **`grove_lcdrgb_effacer`** — LCD RGB : effacer · *instruction*
  - Python : `_grove_lcdrgb().effacer()`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_lcdrgb
  - simulation : `S.ecran('lcdrgb', 'effacer');`
- **`grove_lcdrgb_alimenter`** — LCD RGB : allumer l'affichage · *instruction*
  - champs : ETAT = allumer \| eteindre
  - info-bulle : Masque ou affiche les caractères (ils sont conservés). Le rétroéclairage se commande à part : voir « rétroéclairage ».
  - Python : `_grove_lcdrgb().allumer()`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_lcdrgb
  - simulation : `S.ecran('lcdrgb', 'allume', true);`
- **`grove_lcdrgb_fond_couleur`** — LCD RGB : rétroéclairage rouge · *instruction*
  - champs : COULEUR = 0xFF0000 \| 0xFF7F00 \| 0xFFFF00 \| 0x00FF00 \| 0x0000FF \| 0x4B0082 \| 0x8B00FF \| 0xFFFFFF \| 0x000000
  - info-bulle : Choisit la couleur du fond. « noir » éteint le fond (aucune lumière).
  - Python : `_grove_lcdrgb().fond(255, 0, 0)`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_lcdrgb
  - simulation : `S.ecran('lcdrgb', 'fond', 255, 0, 0);`
- **`grove_lcdrgb_fond_rvb`** — LCD RGB : rétroéclairage rouge 255 vert 0 bleu 0 · *instruction*
  - entrées : R, V, B
  - info-bulle : Chaque intensité va de 0 à 255.
  - Python : `_grove_lcdrgb().fond(255, 0, 0)`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_lcdrgb
  - simulation : `S.ecran('lcdrgb', 'fond', 255, 0, 0);`
- **`grove_lcdrgb_retro`** — LCD RGB : allumer le rétroéclairage · *instruction*
  - champs : ETAT = True \| False
  - info-bulle : Éteindre coupe la lumière du fond ; allumer rétablit la dernière couleur choisie.
  - Python : `_grove_lcdrgb().retro(True)`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_lcdrgb
  - simulation : `S.ecran('lcdrgb', 'retro', true);`
*— Écran OLED 0,96″ —*

- **`grove_oled_init`** — initialiser l'écran OLED 0,96" · *instruction*
  - info-bulle : Adresse I²C 0x3C. Facultatif : l'écran s'initialise à la première utilisation.
  - Python : `_grove_objets["oled"] = _EcranOLED()`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_oled
  - simulation : `S.ecran('oled', 'effacer');`
- **`grove_oled_texte`** — OLED : afficher “ Bonjour ” en colonne 0 ligne 0 · *instruction*
  - entrées : TEXTE, X, Y
  - info-bulle : Colonne de 0 à 20, ligne de 0 à 7 (21 caractères sur 8 lignes).
  - Python : `_grove_oled().texte(str('Bonjour'), 0, 0)`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_oled
  - simulation : `S.ecran('oled', 'texte', S.texte('Bonjour'), 0, 0);`
- **`grove_oled_effacer`** — OLED : effacer l'écran · *instruction*
  - Python : `_grove_oled().effacer()`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_oled
  - simulation : `S.ecran('oled', 'effacer');`

### Grove > Bouton poussoir

- **`grove_bouton_lorsque`** — lorsque le bouton poussoir sur P0 est appuyé ? · *chapeau*
  - champs : BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20
  - entrées : DO
  - info-bulle : S'exécute une fois à chaque appui sur le bouton poussoir Grove.
  - imports / pilotes : import machine, import time, grove_compat, grove_bouton
- **`grove_bouton_appuye`** — bouton poussoir sur P0 appuyé · *valeur (Boolean)*
  - champs : BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20
  - info-bulle : Vrai tant que le bouton poussoir Grove est enfoncé.
  - Python : `_grove_bouton(pin0)`
  - imports / pilotes : import machine, import time, grove_compat, grove_bouton
  - simulation : `(S.brocheLire('P0') === 1)`

### Grove > Buzzer

- **`grove_buzzer_etat`** — buzzer sur P0 marche · *instruction*
  - champs : BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20; ETAT = 1 \| 0
  - info-bulle : Fait sonner le buzzer Grove (marche) ou le fait taire (arrêt).
  - Python : `_grove_buzzer(pin0, 1)`
  - imports / pilotes : import machine, import time, grove_compat, grove_buzzer
  - simulation : `S.buzzerGrove('P0', 1);`
- **`grove_buzzer_bip`** — bip du buzzer sur P0 pendant 200 ms · *instruction*
  - champs : BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20
  - entrées : DUREE
  - info-bulle : Fait sonner le buzzer Grove pendant la durée indiquée (en millisecondes), puis l'arrête.
  - Python : `_grove_buzzer_bip(pin0, 200)`
  - imports / pilotes : import machine, import time, grove_compat, grove_buzzer
  - simulation : `S.buzzerGrove('P0', 1); ⏎ await S.attendre(200); ⏎ S.buzzerGrove('P0', 0);`

### Grove > Capteur de couleur

- **`grove_couleur_init`** — initialiser le capteur de couleur · *instruction*
  - info-bulle : VEML6040, adresse I²C 0x10. Facultatif.
  - Python : `_grove_objets["couleur"] = _CapteurCouleur()`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_veml6040
- **`grove_couleur_lire`** — capteur de couleur : canal rouge · *valeur (Number)*
  - champs : CANAL = rouge \| vert \| bleu \| blanc
  - info-bulle : Valeur brute sur 16 bits.
  - Python : `_grove_couleur().lire("rouge")`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_veml6040
  - simulation : `S.couleurGrove('rouge')`

### Grove > Capteur de gestes

- **`grove_gestes_init`** — initialiser le capteur de gestes · *instruction*
  - info-bulle : Facultatif : le capteur s'initialise à la première lecture.
  - Python : `_grove_objets["gestes"] = _CapteurGestes()`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_paj7620
- **`grove_gestes_est`** — le geste détecté est vers le haut · *valeur (Boolean)*
  - champs : GESTE = haut \| bas \| gauche \| droite \| avant \| arriere \| horaire \| antihoraire \| vague
  - Python : `(_grove_gestes().lire() == "haut")`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_paj7620
  - simulation : `(S.gesteGrove() === 'haut')`
- **`grove_gestes_lire`** — geste détecté · *valeur (String)*
  - info-bulle : Texte vide si aucun geste depuis la dernière lecture.
  - Python : `_grove_gestes().lire()`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_paj7620
  - simulation : `S.gesteGrove()`

### Grove > Capteur de lumière

- **`grove_lumiere`** — luminosité sur P0 en valeur (0 à 1023) · *valeur (Number)*
  - champs : BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20; UNITE = brut \| pourcent
  - info-bulle : Lumière reçue par le capteur de lumière Grove : plus il y a de lumière, plus la valeur est grande. À brancher sur P0, P1 ou P2 (entrées analogiques).
  - Python : `_grove_lumiere(pin0, "brut")`
  - imports / pilotes : import machine, import time, grove_compat, grove_lumiere
  - simulation : `S.unite(S.brocheAnalogique('P0') * 1023 / 4095, 'brut', 300)`

### Grove > Détecteur de mouvement (PIR)

- **`grove_pir`** — mouvement détecté sur P0 · *valeur (Boolean)*
  - champs : BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20
  - info-bulle : Vrai quand le détecteur de mouvement PIR Grove voit bouger une personne ou un animal.
  - Python : `_grove_pir(pin0)`
  - imports / pilotes : import machine, import time, grove_compat, grove_pir
  - simulation : `(S.brocheLire('P0') === 1)`
*— Température & humidité (capteur I²C) —*


### Grove > Environnement

- **`grove_th_init`** — initialiser le capteur température & humidité · *instruction*
  - info-bulle : AHT20 ou DHT20 : même puce, adresse I²C 0x38. Facultatif.
  - Python : `_grove_objets["th"] = _CapteurTH()`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_crc8, grove_aht20
- **`grove_th_mesure`** — capteur T&H : température (°C) · *valeur (Number)*
  - champs : GRANDEUR = c \| f \| h
  - Python : `_grove_th().temperature()`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_crc8, grove_aht20
  - simulation : `S.capteur('temperature')`
*— DHT11 —*

- **`grove_dht11_definir`** — définir le DHT11 sur P0 · *instruction*
  - champs : BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20
  - info-bulle : Facultatif : sans ce bloc, le DHT11 est pris sur P1. -1 si la mesure échoue (capteur mal branché).
  - Python : `_grove_objets["dht11"] = _CapteurDHT11(pin0)`
  - imports / pilotes : import machine, import time, import dht, grove_compat, grove_objets, grove_dht
- **`grove_dht11_mesure`** — DHT11 : température (°C) · *valeur (Number)*
  - champs : GRANDEUR = c \| f \| h
  - info-bulle : Mesure du capteur (une mesure par seconde au plus pour le DHT11, toutes les 2 s pour le DHT22). -1 si la mesure échoue, jamais une valeur fausse.
  - Python : `_grove_dht11().temperature()`
  - imports / pilotes : import machine, import time, import dht, grove_compat, grove_objets, grove_dht
  - simulation : `S.capteur('temperature')`
*— DHT22 —*

- **`grove_dht22_definir`** — définir le DHT22 sur P0 · *instruction*
  - champs : BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20
  - info-bulle : Facultatif : sans ce bloc, le DHT22 est pris sur P1. -1 si la mesure échoue (capteur mal branché).
  - Python : `_grove_objets["dht22"] = _CapteurDHT22(pin0)`
  - imports / pilotes : import machine, import time, import dht, grove_compat, grove_objets, grove_dht
- **`grove_dht22_mesure`** — DHT22 : température (°C) · *valeur (Number)*
  - champs : GRANDEUR = c \| f \| h
  - info-bulle : Mesure du capteur (une mesure par seconde au plus pour le DHT11, toutes les 2 s pour le DHT22). -1 si la mesure échoue, jamais une valeur fausse.
  - Python : `_grove_dht22().temperature()`
  - imports / pilotes : import machine, import time, import dht, grove_compat, grove_objets, grove_dht
  - simulation : `S.capteur('temperature')`
*— CO₂ (SCD30 / SCD41) —*

- **`grove_scd30_init`** — initialiser le capteur CO₂ SCD30 · *instruction*
  - info-bulle : Adresse I²C 0x61. Facultatif.
  - Python : `_grove_objets["scd30"] = _CapteurSCD30()`
  - imports / pilotes : import machine, import time, import struct, grove_compat, grove_objets, grove_crc8, grove_scd30
- **`grove_scd30_lire`** — SCD30 : CO₂ (ppm) · *valeur (Number)*
  - champs : GRANDEUR = co2 \| temperature \| humidite
  - Python : `_grove_scd30().lire("co2")`
  - imports / pilotes : import machine, import time, import struct, grove_compat, grove_objets, grove_crc8, grove_scd30
  - simulation : `S.capteurGrove('co2', 420)`
- **`grove_scd41_init`** — initialiser le capteur CO₂ SCD41 · *instruction*
  - info-bulle : Adresse I²C 0x62. Facultatif.
  - Python : `_grove_objets["scd41"] = _CapteurSCD41()`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_scd41
- **`grove_scd41_lire`** — SCD41 : CO₂ (ppm) · *valeur (Number)*
  - champs : GRANDEUR = co2 \| temperature \| humidite
  - Python : `_grove_scd41().lire("co2")`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_scd41
  - simulation : `S.capteurGrove('co2', 420)`
*— Pression (BMP280) —*

- **`grove_bmp280`** — BMP280 : pression (hPa) · *valeur (Number)*
  - champs : GRANDEUR = pression \| temperature \| altitude
  - info-bulle : Capteur de pression Grove BMP280 (port I²C) : pression de l'air en hectopascals, température en °C, ou altitude estimée en mètres (à partir d'une pression de 1013,25 hPa au niveau de la mer).
  - Python : `_grove_bmp280().mesure("pression")`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_bmp280
  - simulation : `S.capteurGrove('pression', 1013)`
*— Qualité de l'air (SGP30) —*

- **`grove_sgp30`** — qualité de l'air SGP30 : eCO₂ (ppm) · *valeur (Number)*
  - champs : GRANDEUR = eco2 \| cov
  - info-bulle : Capteur de qualité de l'air Grove SGP30 (port I²C) : équivalent CO₂ en ppm ou composés organiques volatils en ppb. Les 15 premières secondes, il rend 400 ppm et 0 ppb (chauffe).
  - Python : `_grove_sgp30().mesure("eco2")`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_sgp30
  - simulation : `S.capteurGrove('co2', 420)`

### Grove > Horloge (RTC)

- **`grove_rtc_regler`** — régler l'horloge au jour 1 mois 9 année 2026 à 8 h 0 min 0 s · *instruction*
  - entrées : JOUR, MOIS, ANNEE, HEURE, MINUTE, SECONDE
  - info-bulle : Met l'horloge temps réel Grove (DS1307 ou DS3231) à la date et à l'heure indiquées. À faire une seule fois : la pile du module garde l'heure, même carte débranchée.
  - Python : `_grove_rtc().regler(2026, 9, 1, 8, 0, 0)`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_rtc
  - simulation : `S.rtcRegler(2026, 9, 1, 8, 0, 0);`
- **`grove_rtc_lire`** — horloge : heure · *valeur (Number)*
  - champs : CHAMP = heure \| minute \| seconde \| jour \| mois \| annee
  - info-bulle : Lit l'heure, la minute, la seconde, le jour, le mois ou l'année de l'horloge temps réel Grove.
  - Python : `_grove_rtc().lire("heure")`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_rtc
  - simulation : `S.rtc('heure')`
- **`grove_rtc_texte`** — horloge : heure en texte (hh:mm:ss) · *valeur (String)*
  - info-bulle : L'heure de l'horloge temps réel sous forme de texte, par exemple « 08:05:30 ».
  - Python : `_grove_rtc().texte()`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_rtc
  - simulation : `S.rtc('texte')`

### Grove > Joystick

- **`grove_joystick_valeur`** — valeur du joystick sur P0 · *valeur (Number)*
  - champs : BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20
  - info-bulle : De 0 à 1023. Un axe par broche.
  - Python : `pin0.read_analog()`
  - imports / pilotes : import machine, import time, grove_compat
  - simulation : `S.joystick('P0')`
- **`grove_joystick_direction`** — joystick X P0 Y P0 vers le haut · *valeur (Boolean)*
  - champs : X = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20; Y = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20; DIRECTION = haut \| bas \| gauche \| droite \| centre
  - Python : `_grove_joystick(pin0, pin0, "haut")`
  - imports / pilotes : import machine, import time, grove_compat, grove_joystick
  - simulation : `S.joystickVers('haut')`
- **`grove_joystick_bouton`** — bouton du joystick sur P0 pressé · *valeur (Boolean)*
  - champs : BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20
  - info-bulle : L'appui sur le manche tire l'axe X presque à zéro.
  - Python : `(pin0.read_analog() < 250)`
  - imports / pilotes : import machine, import time, grove_compat
  - simulation : `(S.capteur('joy_x') < 250)`
*— LED —*


### Grove > LED

- **`grove_led_etat`** — [LED] contrôler la LED à HAUT (1) sur la broche P0 · *instruction*
  - champs : ETAT = 1 \| 0; BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20
  - info-bulle : Allume (HAUT) ou éteint (BAS) la LED. Tout ou rien.
  - Python : `pin0.write_digital(1)`
  - imports / pilotes : import machine, import time, grove_compat
  - simulation : `S.brocheEcrire('P0', 1);`
- **`grove_led_luminosite`** — [LED] régler la luminosité à 1023 sur la broche P0 · *instruction*
  - champs : BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20
  - entrées : NIVEAU
  - info-bulle : De 0 (éteinte) à 1023 (au maximum). La broche est pilotée en modulation de largeur d'impulsion.
  - Python : `pin0.write_analog(max(0, min(1023, 1023)))`
  - imports / pilotes : import machine, import time, grove_compat
  - simulation : `S.mli('P0', (1023) * 100 / 1023);`
*— Barre de LED —*

- **`grove_barre_niveau`** — barre de LED sur Grove 2 (P7 / P6) niveau 5 (0 à 10) · *instruction*
  - champs : PORT = pin7, pin6 \| pin19, pin20 \| pin0, pin1 \| pin1, pin2 \| pin13, pin14 \| pin15, pin16
  - entrées : NIVEAU
  - info-bulle : Allume les LED de la barre de 1 jusqu'au niveau indiqué (0 : toutes éteintes, 10 : toutes allumées).
  - Python : `_grove_barre(pin7, pin6).niveau(5)`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_barreled
  - simulation : `S.barre('niveau', 5);`
- **`grove_barre_led`** — barre de LED sur Grove 2 (P7 / P6) LED n° 1 allumée · *instruction*
  - champs : PORT = pin7, pin6 \| pin19, pin20 \| pin0, pin1 \| pin1, pin2 \| pin13, pin14 \| pin15, pin16; ETAT = 1 \| 0
  - entrées : LED
  - info-bulle : Allume ou éteint une seule LED de la barre (numéro de 1 à 10).
  - Python : `_grove_barre(pin7, pin6).led(1, 1)`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_barreled
  - simulation : `S.barre('led', 1, true);`
*— Ruban RGB (WS2813) —*

- **`grove_ruban_definir`** — définir le ruban RGB sur P0 avec 16 LED(s) · *instruction*
  - champs : BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20; NB : saisie libre
  - info-bulle : Facultatif : sans ce bloc, le ruban est pris sur P1 avec 16 LED.
  - Python : `_grove_objets["ruban"] = _NeoPixelMB(pin0, 16)`
  - imports / pilotes : import machine, import time, import neopixel, grove_compat, grove_objets, grove_teinte
  - simulation : `S.rubanDefinir('P0', 16);`
- **`grove_ruban_couleur`** — colorer tout le ruban en rouge · *instruction*
  - champs : COULEUR = 0xFF0000 \| 0xFF7F00 \| 0xFFFF00 \| 0x00FF00 \| 0x0000FF \| 0x4B0082 \| 0x8B00FF \| 0xFFFFFF \| 0x000000
  - Python : `_grove_ruban().fill(_grove_teinte(0xFF0000)) ⏎ _grove_ruban().show()`
  - imports / pilotes : import machine, import time, import neopixel, grove_compat, grove_objets, grove_teinte
  - simulation : `S.rubanTout('#ff0000');`
- **`grove_ruban_effacer`** — éteindre le ruban · *instruction*
  - Python : `_grove_ruban().clear()`
  - imports / pilotes : import machine, import time, import neopixel, grove_compat, grove_objets, grove_teinte
  - simulation : `S.rubanTout('#000000');`
- **`grove_ruban_couleur_index`** — colorer la LED n° 0 en rouge · *instruction*
  - champs : COULEUR = 0xFF0000 \| 0xFF7F00 \| 0xFFFF00 \| 0x00FF00 \| 0x0000FF \| 0x4B0082 \| 0x8B00FF \| 0xFFFFFF \| 0x000000
  - entrées : INDEX
  - Python : `_grove_ruban()[0] = _grove_teinte(0xFF0000) ⏎ _grove_ruban().show()`
  - imports / pilotes : import machine, import time, import neopixel, grove_compat, grove_objets, grove_teinte
  - simulation : `S.rubanLed(0, '#ff0000');`
- **`grove_ruban_effacer_index`** — éteindre la LED n° 0 · *instruction*
  - entrées : INDEX
  - Python : `_grove_ruban()[0] = (0, 0, 0) ⏎ _grove_ruban().show()`
  - imports / pilotes : import machine, import time, import neopixel, grove_compat, grove_objets, grove_teinte
  - simulation : `S.rubanLed(0, '#000000');`
- **`grove_ruban_perso`** — colorer tout le ruban en R 255 V 0 B 0 · *instruction*
  - entrées : R, V, B
  - Python : `_grove_ruban().fill(_grove_teinte(((255) << 16) + ((0) << 8) + (0))) ⏎ _grove_ruban().show()`
  - imports / pilotes : import machine, import time, import neopixel, grove_compat, grove_objets, grove_teinte
  - simulation : `S.rubanTout(S.rvbHex(255, 0, 0));`
- **`grove_ruban_perso_index`** — colorer la LED n° 0 en R 255 V 0 B 0 · *instruction*
  - entrées : INDEX, R, V, B
  - Python : `_grove_ruban()[0] = _grove_teinte(((255) << 16) + ((0) << 8) + (0)) ⏎ _grove_ruban().show()`
  - imports / pilotes : import machine, import time, import neopixel, grove_compat, grove_objets, grove_teinte
  - simulation : `S.rubanLed(0, S.rvbHex(255, 0, 0));`
- **`grove_ruban_luminosite`** — luminosité du ruban à 100 % · *instruction*
  - entrées : NIVEAU
  - info-bulle : Le module neopixel n'a pas de réglage de luminosité : les couleurs sont atténuées avant envoi.
  - Python : `_grove_lum[0] = max(0, min(100, 100))`
  - imports / pilotes : import machine, import time, import neopixel, grove_compat, grove_objets, grove_teinte
  - simulation : `S.rubanLuminosite(100);`

### Grove > Lecteur MP3

- **`grove_mp3_piste`** — lecteur MP3 sur Grove 2 (P7 / P6) : jouer la piste n° 1 · *instruction*
  - champs : PORT = pin7, pin6 \| pin19, pin20 \| pin0, pin1 \| pin1, pin2 \| pin13, pin14 \| pin15, pin16
  - entrées : PISTE
  - info-bulle : Joue la piste choisie de la carte microSD : 1 pour le premier fichier MP3 copié à la racine de la carte, 2 pour le deuxième, etc.
  - Python : `_mp3_piste(pin7, pin6, 1)`
  - imports / pilotes : import machine, import time, grove_compat, grove_mp3
  - simulation : `S.mp3('piste ' + (1));`
- **`grove_mp3_ordre`** — lecteur MP3 sur Grove 2 (P7 / P6) : Lecture / Pause · *instruction*
  - champs : PORT = pin7, pin6 \| pin19, pin20 \| pin0, pin1 \| pin1, pin2 \| pin13, pin14 \| pin15, pin16; ORDRE = lecture_pause \| stop \| suivant \| precedent \| volume+ \| volume-
  - info-bulle : Commande le lecteur MP3 Grove (v3.0) : « Lecture / Pause » met en pause ou relance, « Stop » arrête, « Suivant » et « Précédent » changent de piste, « Volume + » et « Volume − » changent le volume.
  - Python : `_mp3_ordre(pin7, pin6, "lecture_pause")`
  - imports / pilotes : import machine, import time, grove_compat, grove_mp3
  - simulation : `S.mp3("lecture / pause");`
- **`grove_mp3_volume`** — lecteur MP3 sur Grove 2 (P7 / P6) : régler le volume à 20 (0 à 31) · *instruction*
  - champs : PORT = pin7, pin6 \| pin19, pin20 \| pin0, pin1 \| pin1, pin2 \| pin13, pin14 \| pin15, pin16
  - entrées : VOLUME
  - info-bulle : Règle le volume du lecteur MP3, de 0 (muet) à 31 (le plus fort).
  - Python : `_mp3_volume(pin7, pin6, 20)`
  - imports / pilotes : import machine, import time, grove_compat, grove_mp3
  - simulation : `S.mp3('volume ' + (20) + ' / 31');`
- **`grove_mp3_mode`** — lecteur MP3 sur Grove 2 (P7 / P6) : mode de lecture une fois · *instruction*
  - champs : PORT = pin7, pin6 \| pin19, pin20 \| pin0, pin1 \| pin1, pin2 \| pin13, pin14 \| pin15, pin16; MODE = 0 \| 1 \| 2 \| 3
  - info-bulle : Choisit ce que fait le lecteur MP3 à la fin d'une piste : s'arrêter (une fois), rejouer la même piste, jouer toutes les pistes en boucle, ou les jouer au hasard.
  - Python : `_mp3_mode(pin7, pin6, 0)`
  - imports / pilotes : import machine, import time, grove_compat, grove_mp3
  - simulation : `S.mp3("mode une fois");`
*— Relais —*


### Grove > Moteurs et relais

- **`grove_relais`** — relais sur P0 fermé (marche) · *instruction*
  - champs : BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20; ETAT = 1 \| 0
  - info-bulle : Ferme le contact du relais Grove (l'appareil branché dessus fonctionne) ou l'ouvre (arrêt).
  - Python : `_grove_relais(pin0, 1)`
  - imports / pilotes : import machine, import time, grove_compat, grove_relais
  - simulation : `S.brocheEcrire('P0', 1);`
*— Pilote moteur —*

- **`grove_moteur_vitesse`** — moteur canal 1 vitesse 30 · *instruction*
  - champs : CANAL = 1 \| 2
  - entrées : VITESSE
  - info-bulle : De -63 à 63. Négatif pour tourner à l'envers.
  - Python : `_grove_moteur_vitesse(1, 30)`
  - imports / pilotes : import machine, import time, grove_compat, grove_drv8830
  - simulation : `S.moteurGrove(1, 30);`
- **`grove_moteur_action`** — arrêter le moteur canal 1 · *instruction*
  - champs : ACTION = arret \| frein \| effacer_defaut; CANAL = 1 \| 2
  - Python : `_grove_moteur_arret(1)`
  - imports / pilotes : import machine, import time, grove_compat, grove_drv8830
  - simulation : `S.moteurGrove(1, 0, 'arret');`
- **`grove_moteur_defaut`** — défaut du moteur canal 1 · *valeur (Number)*
  - champs : CANAL = 1 \| 2
  - info-bulle : 0 si tout va bien.
  - Python : `_grove_moteur_defaut(1)`
  - imports / pilotes : import machine, import time, grove_compat, grove_drv8830
  - simulation : `0`
*— Pilote 16 servos (PCA9685) —*

- **`grove_pca_init`** — initialiser le pilote 16 servos à l'adresse 0x7F (Grove) · *instruction*
  - champs : ADRESSE = 0x7F \| 0x40
  - info-bulle : Pilote 16 servos PCA9685 (port I²C). Facultatif avec le module Grove (adresse 0x7F) ; indispensable avec une carte à l'adresse 0x40.
  - Python : `_grove_objets["pca9685"] = _PiloteServos(0x7F)`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_pca9685
- **`grove_pca_angle`** — pilote 16 servos : servo n° 0 à 90 ° · *instruction*
  - entrées : VOIE, ANGLE
  - info-bulle : Place le servomoteur branché sur la voie indiquée (0 à 15) à l'angle voulu (0 à 180°).
  - Python : `_grove_servos().angle(0, 90)`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_pca9685
  - simulation : `S.servo('S' + (0), 90);`
- **`grove_pca_continu`** — pilote 16 servos : servo continu n° 0 à 50 % · *instruction*
  - entrées : VOIE, VITESSE
  - info-bulle : Fait tourner le servomoteur à rotation continue de la voie indiquée (0 à 15), de -100 à 100 % ; 0 = arrêt.
  - Python : `_grove_servos().continu(0, 50)`
  - imports / pilotes : import machine, import time, grove_compat, grove_objets, grove_pca9685
  - simulation : `S.servoContinu('S' + (0), 50);`

### Grove > Potentiomètre

- **`grove_potentiometre`** — potentiomètre sur P0 en valeur (0 à 1023) · *valeur (Number)*
  - champs : BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20; UNITE = brut \| angle \| pourcent
  - info-bulle : Position du bouton du potentiomètre Grove : valeur brute de 0 à 1023, angle de 0 à 300° ou pourcentage de 0 à 100 %. À brancher sur P0, P1 ou P2 (entrées analogiques).
  - Python : `_grove_potentiometre(pin0, "brut")`
  - imports / pilotes : import machine, import time, grove_compat, grove_potentiometre
  - simulation : `S.unite(S.brocheAnalogique('P0') * 1023 / 4095, 'brut', 300)`
- **`grove_potentiometre`** — potentiomètre sur P0 en angle (0 à 300°) · *valeur (Number)*
  - champs : BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20; UNITE = brut \| angle \| pourcent
  - info-bulle : Position du bouton du potentiomètre Grove : valeur brute de 0 à 1023, angle de 0 à 300° ou pourcentage de 0 à 100 %. À brancher sur P0, P1 ou P2 (entrées analogiques).
  - Python : `_grove_potentiometre(pin0, "angle")`
  - imports / pilotes : import machine, import time, grove_compat, grove_potentiometre
  - simulation : `S.unite(S.brocheAnalogique('P0') * 1023 / 4095, 'angle', 300)`

### Grove > Ultrason

- **`grove_ultrason_cm`** — distance (cm) sur P0 · *valeur (Number)*
  - champs : BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20
  - Python : `_grove_distance_cm(pin0)`
  - imports / pilotes : import machine, import time, grove_compat, grove_ultrason
  - simulation : `Math.round(S.capteur('distance'))`
- **`grove_ultrason_pouces`** — distance (pouces) sur P0 · *valeur (Number)*
  - champs : BROCHE = pin0 \| pin1 \| pin2 \| pin6 \| pin7 \| pin8 \| pin12 \| pin13 \| pin14 \| pin15 \| pin16 \| pin19 \| pin20
  - Python : `_grove_distance_pouces(pin0)`
  - imports / pilotes : import machine, import time, grove_compat, grove_ultrason
  - simulation : `Math.round(S.capteur('distance') / 2.54)`
*— Wi-Fi —*


### Réseau

- **`g_wifi_connecter`** — se connecter au Wi-Fi “ Labo-Techno ” mot de passe “ mot de passe ” · *instruction*
  - entrées : SSID, MDP
  - info-bulle : Attend la connexion 10 secondes au plus.
  - Python : `connecter_wifi(str('Labo-Techno'), str('mot de passe'))`
  - imports / pilotes : import network, import time, def_wifi
  - simulation : `await S.wifiConnecter('Labo-Techno');`
- **`g_wifi_connecte`** — connecté au Wi-Fi · *valeur (Boolean)*
  - Python : `_wifi.isconnected()`
  - imports / pilotes : import network, import time, def_wifi
  - simulation : `S.reseau.connecte`
- **`g_wifi_scanner`** — liste des réseaux Wi-Fi visibles · *valeur (Array)*
  - info-bulle : Noms (SSID) des réseaux Wi-Fi que la carte capte.
  - Python : `[r[0].decode() for r in (_wifi.active(True), _wifi.scan())[1]]`
  - imports / pilotes : import network, import time, def_wifi, def_reseau
  - simulation : `S.scannerWifi()`
- **`g_wifi_point_acces`** — créer le point d'accès Wi-Fi “ Galaxia-1 ” mot de passe “ galaxia123 ” · *instruction*
  - entrées : SSID, MDP
  - info-bulle : La carte crée son propre réseau Wi-Fi (adresse 192.168.4.1), indépendant du réseau de l'établissement. Mot de passe : 8 caractères au moins.
  - Python : `creer_point_acces(str('Galaxia-1'), str('galaxia123'))`
  - imports / pilotes : import network, import time, def_wifi, def_reseau
  - simulation : `await S.pointAcces('Galaxia-1', 'galaxia123');`
*— Adresses —*

- **`g_wifi_ip`** — adresse IP de la carte · *valeur (String)*
  - Python : `interface_active().ifconfig()[0]`
  - imports / pilotes : import network, import time, def_wifi, def_reseau
  - simulation : `S.wifiIp()`
- **`g_wifi_info`** — masque de sous-réseau de la carte · *valeur (String)*
  - champs : INFO = masque \| passerelle \| mac
  - info-bulle : Paramètres réseau de la carte (texte).
  - Python : `info_reseau("masque")`
  - imports / pilotes : import network, import time, def_wifi, def_reseau
  - simulation : `S.infoReseau('masque')`
- **`g_wifi_ip_fixe`** — fixer l'adresse IP “ 192.168.1.20 ” masque “ 255.255.255.0 ” passerelle “ 192.168.1.1 ” · *instruction*
  - entrées : IP, MASQUE, PASSERELLE
  - info-bulle : Adresse fixe au lieu d'une adresse donnée automatiquement par la box (DHCP). À placer avant « se connecter au Wi-Fi ».
  - Python : `_wifi.active(True) ⏎ _wifi.ifconfig((str('192.168.1.20'), str('255.255.255.0'), str('192.168.1.1'), str('192.168.1.1')))`
  - imports / pilotes : import network, import time, def_wifi, def_reseau
  - simulation : `S.ipFixe('192.168.1.20', '255.255.255.0', '192.168.1.1');`
*— Messages entre cartes —*

- **`g_reseau_envoyer`** — envoyer “ bonjour ” à l'adresse IP “ 192.168.1.20 ” · *instruction*
  - entrées : VALUE, IP
  - info-bulle : Envoie un message à une autre carte du même réseau (UDP, port 5005).
  - Python : `envoyer_reseau('bonjour', '192.168.1.20')`
  - imports / pilotes : import network, import time, import socket, def_wifi, def_reseau, def_udp
  - simulation : `await S.envoyerReseau('bonjour', '192.168.1.20');`
- **`g_reseau_recu`** — quand un message réseau est reçu ? · *chapeau*
  - entrées : DO
  - info-bulle : Le texte reçu est donné par « message réseau reçu », l'adresse de l'émetteur par « adresse IP de l'expéditeur ».
- **`g_reseau_message`** — message réseau reçu · *valeur (String)*
  - Python : `message_reseau`
  - imports / pilotes : import network, import time, import socket, def_wifi, def_reseau, def_udp
  - simulation : `S.messageReseau`
- **`g_reseau_expediteur`** — adresse IP de l'expéditeur · *valeur (String)*
  - Python : `expediteur_reseau`
  - imports / pilotes : import network, import time, import socket, def_wifi, def_reseau, def_udp
  - simulation : `S.expediteurReseau`
*— Internet —*

- **`g_http_get`** — contenu de la page web “ http://example.com ” · *valeur (String)*
  - entrées : URL
  - info-bulle : Requête HTTP GET ; nécessite une connexion Wi-Fi.
  - Python : `lire_page(str('http://example.com'))`
  - imports / pilotes : def_http
  - simulation : `(await S.httpGet('http://example.com'))`
*— Chiffrement —*

- **`g_chiffrer`** — chiffrer “ bonjour ” avec la clé 3 · *valeur (String)*
  - champs : MODE = chiffrer \| dechiffrer
  - entrées : TEXTE, CLE
  - info-bulle : Chiffrement par décalage (code de César) : chaque lettre avance de « clé » rangs dans l'alphabet. Seul celui qui connaît la clé peut relire le message.
  - Python : `cesar('bonjour', int(3))`
  - imports / pilotes : def_cesar
  - simulation : `S.cesar('bonjour', (3))`

### Logique

- **`controls_if`** — si ? faire ? · *instruction*
  - entrées : IF0, DO0
  - info-bulle : Si une valeur est vraie, alors exécuter certaines instructions.
  - Python : `if False: ⏎     pass`
  - simulation : `if (false) { ⏎ }`
- **`controls_if`** — si ? faire ? · *instruction*
  - entrées : IF0, DO0
  - info-bulle : Si une valeur est vraie, alors exécuter certaines instructions.
  - Python : `if False: ⏎     pass`
  - simulation : `if (false) { ⏎ }`
- **`logic_compare`** — ? = ? · *valeur (Boolean)*
  - champs : OP = EQ \| NEQ \| LT \| LTE \| GT \| GTE
  - entrées : A, B
  - info-bulle : Renvoyer vrai si les deux entrées sont égales.
  - Python : `0 == 0`
  - simulation : `0 == 0`
- **`logic_operation`** — ? et ? · *valeur (Boolean)*
  - champs : OP = AND \| OR
  - entrées : A, B
  - info-bulle : Renvoyer vrai si les deux entrées sont vraies.
  - Python : `False and False`
  - simulation : `false && false`
- **`logic_negate`** — non ? · *valeur (Boolean)*
  - entrées : BOOL
  - info-bulle : Renvoie vrai si l’entrée est fausse. Renvoie faux si l’entrée est vraie.
  - Python : `not True`
  - simulation : `!true`
- **`logic_boolean`** — vrai · *valeur (Boolean)*
  - champs : BOOL = TRUE \| FALSE
  - info-bulle : Renvoie soit vrai soit faux.
  - Python : `True`
  - simulation : `true`
- **`logic_ternary`** — test ? si vrai ? si faux ? · *valeur*
  - entrées : IF, THEN, ELSE
  - info-bulle : Vérifie la condition indiquée dans « test ». Si elle est vraie, renvoie la valeur « si vrai » ; sinon renvoie la valeur « si faux ».
  - Python : `None if False else None`
  - simulation : `false ? null : null`

### Boucles

- **`controls_repeat_ext`** — répéter 10 fois faire ? · *instruction*
  - entrées : TIMES, DO
  - info-bulle : Exécuter des instructions plusieurs fois.
  - Python : `for count in range(10): ⏎     pass`
  - simulation : `for (var count = 0; count < 10; count++) { ⏎   await S.boucle(); ⏎ }`
- **`controls_whileUntil`** — répéter tant que ? faire ? · *instruction*
  - champs : MODE = WHILE \| UNTIL
  - entrées : BOOL, DO
  - info-bulle : Tant qu’une valeur est vraie, alors exécuter des instructions.
  - Python : `while False: ⏎     pass`
  - simulation : `while (false) { ⏎   await S.boucle(); ⏎ }`
- **`controls_for`** — compter avec i de 1 à 10 par 1 faire ? · *instruction*
  - champs : VAR = variable
  - entrées : FROM, TO, BY, DO
  - info-bulle : Faire prendre successivement à la variable « i » les valeurs entre le nombre du début et celui de fin en incrémentant du pas spécifié et exécuter les instructions spécifiées.
  - Python : `for i in range(1, 11): ⏎     pass`
  - simulation : `for (i = 1; i <= 10; i++) { ⏎   await S.boucle(); ⏎ }`
- **`controls_forEach`** — pour chaque élément i dans la liste ? faire ? · *instruction*
  - champs : VAR = variable
  - entrées : LIST, DO
  - info-bulle : Pour chaque élément d’une liste, affecter la valeur de l’élément à la variable « i », puis exécuter quelques instructions.
  - Python : `for i in []: ⏎     pass`
  - simulation : `var i_list = []; ⏎ for (var i_index in i_list) { ⏎   i = i_list[i_index]; ⏎   await S.boucle(); ⏎ }`
- **`controls_flow_statements`** — quitter la boucle · *instruction*
  - champs : FLOW = BREAK \| CONTINUE
  - info-bulle : Sortir de la boucle englobante.
  - Python : `break`
  - simulation : `break;`

### Maths

- **`math_number`** — 0 · *valeur (Number)*
  - champs : NUM : saisie libre
  - info-bulle : Un nombre.
  - Python : `0`
  - simulation : `0`
- **`math_arithmetic`** — 1 + 1 · *valeur (Number)*
  - champs : OP = ADD \| MINUS \| MULTIPLY \| DIVIDE \| POWER
  - entrées : A, B
  - info-bulle : Renvoie la somme des deux nombres.
  - Python : `1 + 1`
  - simulation : `1 + 1`
- **`math_single`** — racine carrée 9 · *valeur (Number)*
  - champs : OP = ROOT \| ABS \| NEG \| LN \| LOG10 \| EXP \| POW10
  - entrées : NUM
  - info-bulle : Renvoie la racine carrée d’un nombre.
  - Python : `math.sqrt(9)`
  - imports / pilotes : import math
  - simulation : `Math.sqrt(9)`
- **`math_round`** — arrondir 3.1 · *valeur (Number)*
  - champs : OP = ROUND \| ROUNDUP \| ROUNDDOWN
  - entrées : NUM
  - info-bulle : Arrondir un nombre au-dessus ou au-dessous.
  - Python : `round(3.1)`
  - imports / pilotes : import math
  - simulation : `Math.round(3.1)`
- **`math_modulo`** — reste de 64 ÷ 10 · *valeur (Number)*
  - entrées : DIVIDEND, DIVISOR
  - info-bulle : Renvoyer le reste de la division euclidienne des deux nombres.
  - Python : `64 % 10`
  - simulation : `64 % 10`
- **`math_constrain`** — contraindre 50 entre 0 et 100 · *valeur (Number)*
  - entrées : VALUE, LOW, HIGH
  - info-bulle : Contraindre un nombre à rester entre les limites spécifiées (incluses).
  - Python : `min(max(50, 0), 100)`
  - simulation : `Math.min(Math.max(50, 0), 100)`
- **`math_random_int`** — entier aléatoire entre 1 et 100 · *valeur (Number)*
  - entrées : FROM, TO
  - info-bulle : Renvoyer un entier aléatoire entre les deux limites spécifiées, incluses.
  - Python : `random.randint(1, 100)`
  - imports / pilotes : import random
  - simulation : `mathRandomInt(1, 100)`
- **`math_random_float`** — fraction aléatoire · *valeur (Number)*
  - info-bulle : Renvoyer une fraction aléatoire entre 0,0 (inclus) et 1,0 (exclus).
  - Python : `random.random()`
  - imports / pilotes : import random
  - simulation : `Math.random()`
- **`math_number_property`** — 0 est pair · *valeur (Boolean)*
  - champs : PROPERTY = EVEN \| ODD \| PRIME \| WHOLE \| POSITIVE \| NEGATIVE \| DIVISIBLE_BY
  - entrées : NUMBER_TO_CHECK
  - info-bulle : Vérifier si un nombre est pair, impair, premier, entier, positif, négatif ou s’il est divisible par un certain nombre. Renvoie vrai ou faux.
  - Python : `0 % 2 == 0`
  - simulation : `0 % 2 === 0`
- **`math_trig`** — sin 45 · *valeur (Number)*
  - champs : OP = SIN \| COS \| TAN \| ASIN \| ACOS \| ATAN
  - entrées : NUM
  - info-bulle : Renvoie le sinus d’un angle en degrés (pas en radians).
  - Python : `math.sin(45 / 180.0 * math.pi)`
  - imports / pilotes : import math
  - simulation : `Math.sin(45 / 180 * Math.PI)`
- **`math_constant`** — π · *valeur (Number)*
  - champs : CONSTANT = PI \| E \| GOLDEN_RATIO \| SQRT2 \| SQRT1_2 \| INFINITY
  - info-bulle : Renvoie une des constantes courantes : π (3,141...), e (2,718...), φ (nom d’or : ½(1+√5) = 1,618…), √2 (1,414...), √½ (0,707...), ou ∞ (infini).
  - Python : `math.pi`
  - imports / pilotes : import math
  - simulation : `Math.PI`
- **`g_map`** — convertir 512 de 0 – 4095 vers 0 – 100 · *valeur (Number)*
  - entrées : VALEUR, A, B, C, D
  - info-bulle : Règle de trois : change d'échelle une valeur.
  - Python : `(512 - 0) * (100 - 0) / (4095 - 0) + 0`
  - simulation : `((512 - 0) * (100 - 0) / (4095 - 0) + 0)`

### Texte

- **`text`** — “ ” · *valeur (String)*
  - champs : TEXT : saisie libre
  - info-bulle : Une lettre, un mot ou une ligne de texte.
  - Python : `''`
  - simulation : `''`
- **`text_join`** — créer un texte avec ? ? · *valeur (String)*
  - entrées : ADD0, ADD1
  - info-bulle : Créer un morceau de texte en joignant bout à bout un nombre quelconque d’éléments dans l’ordre indiqué.
  - Python : `'' + ''`
  - simulation : `'' + ''`
- **`text_length`** — longueur de “ abc ” · *valeur (Number)*
  - entrées : VALUE
  - info-bulle : Renvoie le nombre de lettres (chiffres, ponctuations, symboles et espaces compris) dans le texte fourni.
  - Python : `len('abc')`
  - simulation : `'abc'.length`
- **`text_isEmpty`** — “ ” est vide · *valeur (Boolean)*
  - entrées : VALUE
  - info-bulle : Renvoie vrai si le texte fourni est vide.
  - Python : `not len('')`
  - simulation : `!''.length`
- **`text_changeCase`** — en MAJUSCULES “ abc ” · *valeur (String)*
  - champs : CASE = UPPERCASE \| LOWERCASE \| TITLECASE
  - entrées : TEXT
  - info-bulle : Renvoyer une copie du texte dans une autre casse.
  - Python : `'abc'.upper()`
  - simulation : `'abc'.toUpperCase()`
- **`text_trim`** — supprimer les espaces des deux côtés de “ abc ” · *valeur (String)*
  - champs : MODE = BOTH \| LEFT \| RIGHT
  - entrées : TEXT
  - info-bulle : Renvoyer une copie du texte avec les espaces supprimés d’un ou des deux bouts.
  - Python : `' abc '.strip()`
  - simulation : `' abc '.trim()`
- **`text_indexOf`** — trouver la première occurrence de la chaîne “ b ” dans le texte ? · *valeur (Number)*
  - champs : END = FIRST \| LAST
  - entrées : FIND, VALUE
  - info-bulle : Renvoie l’index de la première/dernière occurrence de la première chaîne dans la seconde. Renvoie 0 si la chaîne n’est pas trouvée.
  - Python : `''.find('b') + 1`
  - simulation : `''.indexOf('b') + 1`
- **`text_charAt`** — dans le texte ? obtenir la lettre nº ? · *valeur (String)*
  - champs : WHERE = FROM_START \| FROM_END \| FIRST \| LAST \| RANDOM
  - entrées : VALUE, AT
  - info-bulle : Renvoie la lettre à la position indiquée.  #1 est le premier élément.
  - Python : `''[0]`
  - simulation : `''.charAt(0)`
- **`text_getSubstring`** — dans le texte ? obtenir la sous-chaîne depuis la lettre nº ? jusqu’à la lettre nº ? · *valeur (String)*
  - champs : WHERE1 = FROM_START \| FROM_END \| FIRST; WHERE2 = FROM_START \| FROM_END \| LAST
  - entrées : STRING, AT1, AT2
  - info-bulle : Renvoie une partie indiquée du texte.
  - Python : `''[ : 1]`
  - simulation : `''.slice(0, 1)`
- **`text_append`** — ajouter le texte “ ” à élément · *instruction*
  - champs : VAR = variable
  - entrées : TEXT
  - info-bulle : Ajouter du texte à la variable « élément ».
  - Python : `_C3_A9l_C3_A9ment = str(_C3_A9l_C3_A9ment) + ''`
  - simulation : `_C3_A9l_C3_A9ment += '';`

### Listes

- **`lists_create_with`** — créer une liste avec ? ? ? · *valeur (Array)*
  - entrées : ADD0, ADD1, ADD2
  - info-bulle : Créer une liste avec un nombre quelconque d’éléments.
  - Python : `[None, None, None]`
  - simulation : `[null, null, null]`
- **`lists_repeat`** — créer une liste avec l’élément ? répété 5 fois · *valeur (Array)*
  - entrées : ITEM, NUM
  - info-bulle : Crée une liste consistant en la valeur fournie répétée le nombre de fois indiqué.
  - Python : `[None] * 5`
  - simulation : `listsRepeat(null, 5)`
- **`lists_length`** — longueur de ? · *valeur (Number)*
  - entrées : VALUE
  - info-bulle : Renvoie la longueur d’une liste.
  - Python : `len([])`
  - simulation : `[].length`
- **`lists_isEmpty`** — ? est vide · *valeur (Boolean)*
  - entrées : VALUE
  - info-bulle : Renvoie vrai si la liste est vide.
  - Python : `not len([])`
  - simulation : `![].length`
- **`lists_indexOf`** — dans la liste ? trouver la première occurrence de l’élément ? · *valeur (Number)*
  - champs : END = FIRST \| LAST
  - entrées : VALUE, FIND
  - info-bulle : Renvoie l’index de la première/dernière occurrence de l’élément dans la liste. Renvoie 0 si l’élément n’est pas trouvé.
  - Python : `first_index('', [])`
  - imports / pilotes : first_index
  - simulation : `[].indexOf('') + 1`
- **`lists_getIndex`** — dans la liste ? obtenir nº ? · *valeur*
  - champs : MODE = GET \| GET_REMOVE \| REMOVE; SPACE : saisie libre; WHERE = FROM_START \| FROM_END \| FIRST \| LAST \| RANDOM
  - entrées : VALUE, AT
  - info-bulle : Renvoie l’élément à la position indiquée dans une liste.  #1 est le premier élément.
  - Python : `[][0]`
  - simulation : `[][0]`
- **`lists_setIndex`** — dans la liste ? mettre nº ? comme ? · *instruction*
  - champs : MODE = SET \| INSERT; SPACE : saisie libre; WHERE = FROM_START \| FROM_END \| FIRST \| LAST \| RANDOM
  - entrées : LIST, AT, TO
  - info-bulle : Définit l’élément à la position indiquée dans une liste.  #1 est le premier élément.
  - Python : `[][0] = None`
  - simulation : `[][0] = null;`
- **`lists_getSublist`** — dans la liste ? obtenir la sous-liste depuis le n° ? jusqu’au nº ? · *valeur (Array)*
  - champs : WHERE1 = FROM_START \| FROM_END \| FIRST; WHERE2 = FROM_START \| FROM_END \| LAST
  - entrées : LIST, AT1, AT2
  - info-bulle : Crée une copie de la partie spécifiée d’une liste.
  - Python : `[][ : 1]`
  - simulation : `[].slice(0, 1)`
- **`lists_split`** — créer une liste depuis le texte ? séparateur ? · *valeur (Array)*
  - champs : MODE = SPLIT \| JOIN
  - entrées : INPUT, DELIM
  - info-bulle : Couper un texte en une liste de textes, en coupant à chaque séparateur.
  - Python : `''.split()`
  - simulation : `''.split('')`
- **`lists_sort`** — trier numérique croissant ? · *valeur (Array)*
  - champs : TYPE = NUMERIC \| TEXT \| IGNORE_CASE; DIRECTION = 1 \| -1
  - entrées : LIST
  - info-bulle : Trier une copie d’une liste.
  - Python : `lists_sort([], "NUMERIC", False)`
  - imports / pilotes : lists_sort
  - simulation : `[].slice().sort(listsGetSortCompare("NUMERIC", 1))`
- **`lists_reverse`** — inverser ? · *valeur (Array)*
  - entrées : LIST
  - info-bulle : Inverser la copie d’une liste.
  - Python : `list(reversed([]))`
  - simulation : `[].slice().reverse()`
- **`math_on_list`** — somme de la liste ? · *valeur (Number)*
  - champs : OP = SUM \| MIN \| MAX \| AVERAGE \| MEDIAN \| MODE \| STD_DEV \| RANDOM
  - entrées : LIST
  - info-bulle : Renvoyer la somme de tous les nombres dans la liste.
  - Python : `sum([])`
  - simulation : `[].reduce(function(x, y) {return x + y;}, 0)`

---

## Annexe B — Pilotes et fonctions d'aide MicroPython (code exact)

Chaque entrée est une clé de `Blockly.Python.definitions_` : le texte est inséré une seule fois en tête du programme quand un bloc l'utilise (les clés `import_…` sont des imports). `grove_compat` est la couche de compatibilité micro:bit (§13).

### `def_effacer`

```python
def effacer_ecran():
    print('\x1b[2J', end='')
```

### `message_radio`

```python
message_radio = ''
```

### `mli_base`

```python
_sorties_mli = {}
```

### `def_pwm`

```python
def regler_mli(broche, rapport, frequence=50):
    sortie = _sorties_mli.get(broche)
    if sortie is None:
        sortie = machine.PWM(machine.Pin(broche), freq=frequence)
        _sorties_mli[broche] = sortie
    sortie.duty_u16(int(65535 * max(0, min(100, rapport)) / 100))
```

### `chrono`

```python
_chrono = [time.ticks_ms()]
```

### `def_servo`

```python
def regler_servo(broche, largeur_ms):
    sortie = _sorties_mli.get(broche)
    if sortie is None or sortie.freq() != 50:
        sortie = machine.PWM(machine.Pin(broche), freq=50)
        _sorties_mli[broche] = sortie
    sortie.duty_u16(int(65535 * largeur_ms / 20))
```

### `def_buzzer`

```python
def jouer_buzzer(broche, frequence, duree_ms):
    if frequence <= 0:
        time.sleep_ms(int(duree_ms))
        return
    sortie = machine.PWM(machine.Pin(broche))
    sortie.freq(int(frequence))
    sortie.duty_u16(32768)
    time.sleep_ms(int(duree_ms))
    sortie.deinit()
```

### `def_ultrason`

```python
def distance_ultrason(broche):
    signal = machine.Pin(broche, machine.Pin.OUT)
    signal.value(0)
    time.sleep_us(2)
    signal.value(1)
    time.sleep_us(10)
    signal.value(0)
    signal = machine.Pin(broche, machine.Pin.IN)
    duree = machine.time_pulse_us(signal, 1, 30000)
    return round(duree / 58, 1) if duree > 0 else -1
```

### `obj_dht11_P0`

```python
dht11_P0 = dht.DHT11(machine.Pin(machine.Pin.P0))
```

### `def_dht`

```python
def mesure_dht(capteur, grandeur):
    try:
        capteur.measure()
    except OSError:
        return -999
    return capteur.temperature() if grandeur == 't' else capteur.humidity()
```

### `grove_compat`

```python
# >>> pilote compat_microbit
# Couche de compatibilite : broches et fonctions de la micro:bit, sur la Galaxia.
class _BrocheMB:
    NO_PULL = 0
    PULL_UP = 1
    PULL_DOWN = 2
    def __init__(self, n):
        self.n = n
        self._mode = None
        self._obj = None
    def _passer(self, mode):
        if self._mode == mode:
            return self._obj
        if self._mode == "mli":
            self._obj.deinit()
        if mode == "sortie":
            self._obj = machine.Pin(self.n, machine.Pin.OUT)
        elif mode == "entree":
            self._obj = machine.Pin(self.n, machine.Pin.IN)
        elif mode == "mli":
            self._obj = machine.PWM(machine.Pin(self.n), freq=1000)
        else:
            self._obj = machine.ADC(machine.Pin(self.n), atten=machine.ADC.ATTN_11DB)
        self._mode = mode
        return self._obj
    def write_digital(self, v):
        self._passer("sortie").value(1 if v else 0)
    def read_digital(self):
        return self._passer("entree").value()
    def write_analog(self, v):
        self._passer("mli").duty_u16(int(max(0, min(1023, v)) * 64))
    def set_analog_period(self, ms):
        self._passer("mli").freq(int(1000 / max(1, ms)))
    def read_analog(self):
        return self._passer("analogique").read() * 1023 // 4095
    def set_pull(self, mode):
        self._passer("entree")

pin0 = _BrocheMB(machine.Pin.P0)
pin1 = _BrocheMB(machine.Pin.P1)
pin2 = _BrocheMB(machine.Pin.P2)
pin6 = _BrocheMB(machine.Pin.P6)
pin7 = _BrocheMB(machine.Pin.P7)
pin8 = _BrocheMB(machine.Pin.P8)
pin12 = _BrocheMB(machine.Pin.P12)
pin13 = _BrocheMB(machine.Pin.P13)
pin14 = _BrocheMB(machine.Pin.P14)
pin15 = _BrocheMB(machine.Pin.P15)
pin16 = _BrocheMB(machine.Pin.P16)
pin19 = _BrocheMB(machine.Pin.P19)
pin20 = _BrocheMB(machine.Pin.P20)

def sleep(ms):
    time.sleep_ms(int(ms))

def running_time():
    return time.ticks_ms()

class _NeoPixelMB:
    def __init__(self, broche, n):
        import neopixel
        self._np = neopixel.NeoPixel(machine.Pin(broche.n), n)
    def __setitem__(self, i, c):
        self._np[i] = c
    def __getitem__(self, i):
        return self._np[i]
    def __len__(self):
        return len(self._np)
    def fill(self, c):
        self._np.fill(c)
    def show(self):
        self._np.write()
    def clear(self):
        self._np.fill((0, 0, 0))
        self._np.write()

# Bus I2C au format micro:bit (i2c.init / write / read) : port Grove 1, SCL = P19, SDA = P20.
class _I2cMB:
    def __init__(self):
        self._bus = None
    def init(self, freq=100000, sda=None, scl=None):
        if self._bus is None or sda is not None or scl is not None:
            scl = scl or pin19
            sda = sda or pin20
            self._bus = machine.SoftI2C(scl=machine.Pin(scl.n), sda=machine.Pin(sda.n), freq=freq)
    def _b(self):
        if self._bus is None:
            self.init()
        return self._bus
    def write(self, adr, tampon, repeat=False):
        self._b().writeto(adr, tampon, not repeat)
    def read(self, adr, n, repeat=False):
        return self._b().readfrom(adr, n, not repeat)
    def scan(self):
        return self._b().scan()

i2c = _I2cMB()

# Liaison serie au format micro:bit (uart.init(9600, tx=..., rx=...)) : UART 1 de la Galaxia.
# uart.init(115200) sans broches rend la liaison a l USB sur la micro:bit : rien a faire ici.
class _UartMB:
    def __init__(self):
        self._u = None
    def init(self, baudrate=9600, bits=8, parity=None, stop=1, tx=None, rx=None):
        if tx is None and rx is None:
            return
        self._u = machine.UART(1, baudrate=baudrate, tx=machine.Pin(tx.n), rx=machine.Pin(rx.n))
    def write(self, octets):
        if self._u:
            self._u.write(octets)
    def read(self, n=None):
        return self._u.read(n) if self._u else None
    def any(self):
        return self._u.any() if self._u else 0

uart = _UartMB()
# <<< pilote compat_microbit
```

### `grove_objets`

```python
# >>> pilote objets
_grove_objets = {}

def _grove_obj(nom, fabrique):
    if nom not in _grove_objets:
        _grove_objets[nom] = fabrique()
    return _grove_objets[nom]
# <<< pilote objets
```

### `grove_tm1637`

```python
# >>> pilote tm1637
_TM_SEG = (0x3F, 0x06, 0x5B, 0x4F, 0x66, 0x6D, 0x7D, 0x07, 0x7F, 0x6F)

class _Afficheur4:
    def __init__(self, clk, dio):
        self.clk = clk
        self.dio = dio
        self.lum = 7
        self.pts = False
        self.tampon = [0, 0, 0, 0]

    def _debut(self):
        self.dio.write_digital(1)
        self.clk.write_digital(1)
        self.dio.write_digital(0)
        self.clk.write_digital(0)

    def _fin(self):
        self.clk.write_digital(0)
        self.dio.write_digital(0)
        self.clk.write_digital(1)
        self.dio.write_digital(1)

    def _octet(self, valeur):
        for i in range(8):
            self.clk.write_digital(0)
            self.dio.write_digital((valeur >> i) & 1)
            self.clk.write_digital(1)
        # neuvieme front : acquittement de l afficheur
        self.clk.write_digital(0)
        self.dio.write_digital(1)
        self.clk.write_digital(1)
        self.clk.write_digital(0)

    def _envoyer(self):
        self._debut(); self._octet(0x40); self._fin()
        self._debut(); self._octet(0xC0)
        for i in range(4):
            v = self.tampon[i]
            if i == 1 and self.pts:
                v = v | 0x80
            self._octet(v)
        self._fin()
        self._debut(); self._octet(0x88 | (self.lum & 7)); self._fin()

    def effacer(self):
        self.tampon = [0, 0, 0, 0]
        self._envoyer()

    def chiffre(self, position, valeur):
        position = max(0, min(3, int(position)))
        valeur = int(valeur)
        self.tampon[position] = _TM_SEG[valeur % 10] if 0 <= valeur <= 9 else 0
        self._envoyer()

    def nombre(self, valeur):
        valeur = int(valeur)
        negatif = valeur < 0
        valeur = abs(valeur) % 10000
        for i in range(3, -1, -1):
            self.tampon[i] = _TM_SEG[valeur % 10]
            valeur = valeur // 10
        if negatif:
            self.tampon[0] = 0x40
        self._envoyer()

    def points(self, actif):
        self.pts = bool(actif)
        self._envoyer()

    def luminosite(self, niveau):
        self.lum = max(0, min(7, int(niveau)))
        self._envoyer()

# Par defaut : CLK sur P0, DIO sur P1.
def _grove_afficheur():
    return _grove_obj("afficheur", lambda: _Afficheur4(pin0, pin1))
# <<< pilote tm1637
```

### `grove_lcd1602`

```python
# >>> pilote lcd1602
class _EcranLCD:
    ADR = 0x3E

    def __init__(self):
        i2c.init()
        self.controle = 0x04
        sleep(50)
        self._commande(0x28)                       # 2 lignes, 5x8
        self._commande(0x08 | self.controle)       # affichage allume
        self._commande(0x06)                       # avance du curseur
        self.effacer()

    def _commande(self, valeur):
        i2c.write(self.ADR, bytes([0x80, valeur]))

    def _donnee(self, valeur):
        i2c.write(self.ADR, bytes([0x40, valeur]))

    def effacer(self):
        self._commande(0x01)
        sleep(2)

    def allumer(self):
        self.controle = self.controle | 0x04
        self._commande(0x08 | self.controle)

    def eteindre(self):
        self.controle = self.controle & 0xFB
        self._commande(0x08 | self.controle)

    def texte(self, message, x, y):
        x = max(0, min(15, int(x)))
        y = max(0, min(1, int(y)))
        self._commande((x | 0x80) if y == 0 else (x | 0xC0))
        for c in str(message)[:16 - x]:
            self._donnee(ord(c))

def _grove_lcd():
    return _grove_obj("lcd", _EcranLCD)
# <<< pilote lcd1602
```

### `grove_lcdrgb`

```python
# >>> pilote lcdrgb
class _EcranLCDRGB:
    ADR = 0x3E
    RGB = 0x62

    def __init__(self):
        i2c.init()
        self.controle = 0x04
        self.couleur = (255, 255, 255)
        self.fond_actif = True
        sleep(50)
        self._commande(0x28)                       # 2 lignes, 5x8
        sleep(5)
        self._commande(0x28)
        sleep(1)
        self._commande(0x28)
        self._commande(0x08 | self.controle)       # affichage allume
        self.effacer()
        self._commande(0x06)                       # avance du curseur
        self._rgb(0x00, 0x00)                      # MODE1
        self._rgb(0x01, 0x00)                      # MODE2
        self._rgb(0x08, 0xAA)                      # LEDOUT : PWM sur R, V, B
        self.fond(255, 255, 255)

    def _commande(self, valeur):
        i2c.write(self.ADR, bytes([0x80, valeur]))

    def _donnee(self, valeur):
        i2c.write(self.ADR, bytes([0x40, valeur]))

    def _rgb(self, registre, valeur):
        i2c.write(self.RGB, bytes([registre, valeur]))

    def effacer(self):
        self._commande(0x01)
        sleep(2)

    def allumer(self):
        self.controle = self.controle | 0x04
        self._commande(0x08 | self.controle)

    def eteindre(self):
        self.controle = self.controle & 0xFB
        self._commande(0x08 | self.controle)

    def texte(self, message, x, y):
        x = max(0, min(15, int(x)))
        y = max(0, min(1, int(y)))
        self._commande((x | 0x80) if y == 0 else (x | 0xC0))
        for c in str(message)[:16 - x]:
            self._donnee(ord(c))

    def _ecrire_fond(self, r, v, b):
        self._rgb(0x04, r)
        self._rgb(0x03, v)
        self._rgb(0x02, b)

    def fond(self, r, v, b):
        r = max(0, min(255, int(r)))
        v = max(0, min(255, int(v)))
        b = max(0, min(255, int(b)))
        self.couleur = (r, v, b)
        if self.fond_actif:
            self._ecrire_fond(r, v, b)

    def retro(self, actif):
        self.fond_actif = actif
        if actif:
            self._ecrire_fond(self.couleur[0], self.couleur[1], self.couleur[2])
        else:
            self._ecrire_fond(0, 0, 0)

def _grove_lcdrgb():
    return _grove_obj("lcdrgb", _EcranLCDRGB)
# <<< pilote lcdrgb
```

### `grove_oled`

```python
# >>> pilote oled
_OLED_POLICE = (
    b'\x00\x00\x00\x00\x00\x00\x00\x5f\x00\x00\x00\x07\x00\x07\x00\x14\x7f\x14\x7f\x14'
    b'\x24\x2a\x7f\x2a\x12\x23\x13\x08\x64\x62\x36\x49\x56\x20\x50\x00\x05\x03\x00\x00'
    b'\x00\x1c\x22\x41\x00\x00\x41\x22\x1c\x00\x14\x08\x3e\x08\x14\x08\x08\x3e\x08\x08'
    b'\x00\x50\x30\x00\x00\x08\x08\x08\x08\x08\x00\x60\x60\x00\x00\x20\x10\x08\x04\x02'
    b'\x3e\x51\x49\x45\x3e\x00\x42\x7f\x40\x00\x42\x61\x51\x49\x46\x21\x41\x45\x4b\x31'
    b'\x18\x14\x12\x7f\x10\x27\x45\x45\x45\x39\x3c\x4a\x49\x49\x30\x01\x71\x09\x05\x03'
    b'\x36\x49\x49\x49\x36\x06\x49\x49\x29\x1e\x00\x36\x36\x00\x00\x00\x56\x36\x00\x00'
    b'\x08\x14\x22\x41\x00\x14\x14\x14\x14\x14\x00\x41\x22\x14\x08\x02\x01\x51\x09\x06'
    b'\x32\x49\x79\x41\x3e\x7e\x11\x11\x11\x7e\x7f\x49\x49\x49\x36\x3e\x41\x41\x41\x22'
    b'\x7f\x41\x41\x22\x1c\x7f\x49\x49\x49\x41\x7f\x09\x09\x09\x01\x3e\x41\x49\x49\x7a'
    b'\x7f\x08\x08\x08\x7f\x00\x41\x7f\x41\x00\x20\x40\x41\x3f\x01\x7f\x08\x14\x22\x41'
    b'\x7f\x40\x40\x40\x40\x7f\x02\x0c\x02\x7f\x7f\x04\x08\x10\x7f\x3e\x41\x41\x41\x3e'
    b'\x7f\x09\x09\x09\x06\x3e\x41\x51\x21\x5e\x7f\x09\x19\x29\x46\x46\x49\x49\x49\x31'
    b'\x01\x01\x7f\x01\x01\x3f\x40\x40\x40\x3f\x1f\x20\x40\x20\x1f\x3f\x40\x38\x40\x3f'
    b'\x63\x14\x08\x14\x63\x07\x08\x70\x08\x07\x61\x51\x49\x45\x43\x00\x7f\x41\x41\x00'
    b'\x02\x04\x08\x10\x20\x00\x41\x41\x7f\x00\x04\x02\x01\x02\x04\x40\x40\x40\x40\x40'
    b'\x00\x01\x02\x04\x00\x20\x54\x54\x54\x78\x7f\x48\x44\x44\x38\x38\x44\x44\x44\x20'
    b'\x38\x44\x44\x48\x7f\x38\x54\x54\x54\x18\x08\x7e\x09\x01\x02\x0c\x52\x52\x52\x3e'
    b'\x7f\x08\x04\x04\x78\x00\x44\x7d\x40\x00\x20\x40\x44\x3d\x00\x7f\x10\x28\x44\x00'
    b'\x00\x41\x7f\x40\x00\x7c\x04\x18\x04\x78\x7c\x08\x04\x04\x78\x38\x44\x44\x44\x38'
    b'\x7c\x14\x14\x14\x08\x08\x14\x14\x18\x7c\x7c\x08\x04\x04\x08\x48\x54\x54\x54\x20'
    b'\x04\x3f\x44\x40\x20\x3c\x40\x40\x20\x7c\x1c\x20\x40\x20\x1c\x3c\x40\x30\x40\x3c'
    b'\x44\x28\x10\x28\x44\x0c\x50\x50\x50\x3c\x44\x64\x54\x4c\x44\x00\x08\x36\x41\x00'
    b'\x00\x00\x7f\x00\x00\x00\x41\x36\x08\x00\x10\x08\x08\x10\x08'
)
_OLED_ACCENTS = "àâäéèêëîïôöùûüçÀÂÄÉÈÊËÎÏÔÖÙÛÜÇ"
_OLED_SANS = "aaaeeeeiioouuucAAAEEEEIIOOUUUC"

def _oled_ascii(texte):
    r = ""
    for c in texte:
        i = _OLED_ACCENTS.find(c)
        if i >= 0:
            c = _OLED_SANS[i]
        r += c if 32 <= ord(c) <= 126 else "?"
    return r

class _EcranOLED:
    ADR = 0x3C

    def __init__(self):
        i2c.init()
        for c in (0xAE, 0xD5, 0x80, 0xA8, 0x3F, 0xD3, 0x00, 0x40, 0x8D, 0x14, 0x20, 0x00,
                  0xA1, 0xC8, 0xDA, 0x12, 0x81, 0xCF, 0xD9, 0xF1, 0xDB, 0x40, 0xA4, 0xA6, 0xAF):
            self._commande(c)
        self.effacer()

    def _commande(self, valeur):
        i2c.write(self.ADR, bytes([0x00, valeur]))

    def _zone(self, x0, x1, page0, page1):
        for c in (0x21, x0, x1, 0x22, page0, page1):
            self._commande(c)

    def effacer(self):
        self._zone(0, 127, 0, 7)
        vide = bytearray(17)
        vide[0] = 0x40
        for i in range(64):
            i2c.write(self.ADR, vide)

    def texte(self, message, x, y):
        x = max(0, min(20, int(x)))
        y = max(0, min(7, int(y)))
        s = _oled_ascii(str(message))[:21 - x]
        if not s:
            return
        self._zone(x * 6, x * 6 + len(s) * 6 - 1, y, y)
        d = bytearray(1 + 6 * len(s))
        d[0] = 0x40
        for i in range(len(s)):
            o = (ord(s[i]) - 32) * 5
            for k in range(5):
                d[1 + 6 * i + k] = _OLED_POLICE[o + k]
        i2c.write(self.ADR, d)

def _grove_oled():
    return _grove_obj("oled", _EcranOLED)
# <<< pilote oled
```

### `grove_bouton`

```python
# >>> pilote bouton
_grove_bouton_avant = {}

def _grove_bouton(broche):
    return broche.read_digital() == 1

# Vrai une seule fois par appui (front montant) : pour « lorsque le bouton est appuye ».
def _grove_bouton_front(broche):
    etat = broche.read_digital() == 1
    avant = _grove_bouton_avant.get(id(broche), False)
    _grove_bouton_avant[id(broche)] = etat
    return etat and not avant
# <<< pilote bouton
```

### `grove_buzzer`

```python
# >>> pilote buzzer
def _grove_buzzer(broche, etat):
    broche.write_digital(1 if etat else 0)

def _grove_buzzer_bip(broche, duree):
    broche.write_digital(1)
    sleep(int(duree))
    broche.write_digital(0)
# <<< pilote buzzer
```

### `grove_veml6040`

```python
# >>> pilote veml6040
class _CapteurCouleur:
    ADR = 0x10
    CANAUX = {"rouge": 0x08, "vert": 0x09, "bleu": 0x0A, "blanc": 0x0B}

    def __init__(self):
        i2c.init()
        # Configuration : mesure continue, integration 40 ms.
        i2c.write(self.ADR, bytes([0x00, 0x00, 0x00]))
        sleep(50)

    def lire(self, canal):
        i2c.write(self.ADR, bytes([self.CANAUX[canal]]))
        t = i2c.read(self.ADR, 2)
        return t[0] + (t[1] << 8)   # 16 bits, octet de poids faible en tete

def _grove_couleur():
    return _grove_obj("couleur", _CapteurCouleur)
# <<< pilote veml6040
```

### `grove_paj7620`

```python
# >>> pilote paj7620
_PAJ_ADR = 0x73
_PAJ_INIT = (
    (0xEF, 0x00), (0x37, 0x07), (0x38, 0x17), (0x39, 0x06), (0x42, 0x01),
    (0x46, 0x2D), (0x47, 0x0F), (0x48, 0x3C), (0x49, 0x00), (0x4A, 0x1E),
    (0x4C, 0x20), (0x51, 0x10), (0x5E, 0x10), (0x60, 0x27), (0x80, 0x42),
    (0x81, 0x44), (0x82, 0x04), (0x8B, 0x01), (0x90, 0x06), (0x95, 0x0A),
    (0x96, 0x0C), (0x97, 0x05), (0x9A, 0x14), (0x9C, 0x3F), (0xA5, 0x19),
    (0xCC, 0x19), (0xCD, 0x0B), (0xCE, 0x13), (0xCF, 0x64), (0xD0, 0x21),
    (0xEF, 0x01), (0x02, 0x0F), (0x03, 0x10), (0x04, 0x02), (0x25, 0x01),
    (0x27, 0x39), (0x28, 0x7F), (0x29, 0x08), (0x3E, 0xFF), (0x5E, 0x3D),
    (0x65, 0x96), (0x67, 0x97), (0x69, 0xCD), (0x6A, 0x01), (0x6D, 0x2C),
    (0x6E, 0x01), (0x72, 0x01), (0x73, 0x35), (0x77, 0x01), (0xEF, 0x00),
)

# bit 0 a 7 du registre 0x43, puis bit 0 du registre 0x44
_PAJ_NOMS = ("haut", "bas", "gauche", "droite",
             "avant", "arriere", "horaire", "antihoraire")

class _CapteurGestes:
    def __init__(self):
        i2c.init()
        # Reveil du capteur : la premiere lecture echoue souvent.
        try:
            i2c.write(_PAJ_ADR, bytes([0x00]))
            i2c.read(_PAJ_ADR, 1)
        except OSError:
            pass
        sleep(5)
        for registre, valeur in _PAJ_INIT:
            i2c.write(_PAJ_ADR, bytes([registre, valeur]))

    def lire(self):
        try:
            i2c.write(_PAJ_ADR, bytes([0x43]))
            drapeaux = i2c.read(_PAJ_ADR, 2)
        except OSError:
            return ""
        bas = drapeaux[0]
        for i in range(8):
            if bas & (1 << i):
                return _PAJ_NOMS[i]
        if drapeaux[1] & 1:
            return "vague"
        return ""

def _grove_gestes():
    return _grove_obj("gestes", _CapteurGestes)
# <<< pilote paj7620
```

### `grove_lumiere`

```python
# >>> pilote lumiere
def _grove_lumiere(broche, unite):
    v = broche.read_analog()
    if unite == "pourcent":
        return round(v * 100 / 1023)
    return v
# <<< pilote lumiere
```

### `grove_pir`

```python
# >>> pilote pir
def _grove_pir(broche):
    return broche.read_digital() == 1
# <<< pilote pir
```

### `grove_crc8`

```python
# >>> pilote crc8
def _grove_crc8(donnees):
    crc = 0xFF
    for octet in donnees:
        crc ^= octet
        for _ in range(8):
            if crc & 0x80:
                crc = ((crc << 1) ^ 0x31) & 0xFF
            else:
                crc = (crc << 1) & 0xFF
    return crc
# <<< pilote crc8
```

### `grove_aht20`

```python
# >>> pilote aht20
class _CapteurTH:
    ADR = 0x38

    def __init__(self):
        i2c.init()
        sleep(40)
        i2c.write(self.ADR, bytes([0xBE, 0x08, 0x00]))
        sleep(10)

    def _mesurer(self):
        i2c.write(self.ADR, bytes([0xAC, 0x33, 0x00]))
        sleep(80)
        t = i2c.read(self.ADR, 7)
        # Le 7e octet controle les 6 premiers : mesure rejetee si faux.
        if _grove_crc8(t[0:6]) != t[6]:
            return None
        return t

    def humidite(self):
        t = self._mesurer()
        if t is None:
            return -1
        brut = (t[1] << 12) + (t[2] << 4) + (t[3] >> 4)
        return brut * 100 / 1048576

    def temperature(self):
        t = self._mesurer()
        if t is None:
            return -1
        brut = ((t[3] & 0x0F) << 16) + (t[4] << 8) + t[5]
        return brut * 200 / 1048576 - 50

def _grove_th():
    return _grove_obj("th", _CapteurTH)
# <<< pilote aht20
```

### `grove_dht`

```python
# >>> pilote dht
class _CapteurDHT11:
    PERIODE = 1000
    def __init__(self, broche, decalage=0):
        self._c = self._capteur(machine.Pin(broche.n))
        self._t = None
        self.t, self.h = -1, -1

    def _capteur(self, p):
        return dht.DHT11(p)

    def _mesurer(self):
        if self._t is not None and time.ticks_diff(time.ticks_ms(), self._t) < self.PERIODE:
            return self.t != -1
        self._t = time.ticks_ms()
        try:
            self._c.measure()
            self.t, self.h = self._c.temperature(), self._c.humidity()
            return True
        except OSError:
            self.t, self.h = -1, -1
            return False

    def temperature(self):
        return self.t if self._mesurer() else -1

    def humidite(self):
        return self.h if self._mesurer() else -1

class _CapteurDHT22(_CapteurDHT11):
    PERIODE = 2000

    def _capteur(self, p):
        return dht.DHT22(p)

def _grove_dht11():
    return _grove_obj("dht11", lambda: _CapteurDHT11(pin1))

def _grove_dht22():
    return _grove_obj("dht22", lambda: _CapteurDHT22(pin1))
# <<< pilote dht
```

### `grove_scd30`

```python
# >>> pilote scd30
class _CapteurSCD30:
    ADR = 0x61

    def __init__(self):
        i2c.init()
        self._commande(0x0010, 0x0000)   # mesure continue
        sleep(20)

    def _commande(self, commande, valeur):
        trame = bytes([commande >> 8, commande & 0xFF, valeur >> 8, valeur & 0xFF])
        i2c.write(self.ADR, trame + bytes([_grove_crc8(trame[2:4])]))

    def _pret(self):
        i2c.write(self.ADR, bytes([0x02, 0x02]))
        sleep(3)
        t = i2c.read(self.ADR, 3)
        return ((t[0] << 8) + t[1]) != 0

    def lire(self, grandeur):
        if not self._pret():
            return -1
        i2c.write(self.ADR, bytes([0x03, 0x00]))
        sleep(3)
        t = i2c.read(self.ADR, 18)
        # Trois flottants, chacun en deux moities suivies de leur CRC.
        depart = {"co2": 0, "temperature": 6, "humidite": 12}[grandeur]
        d = depart
        return struct.unpack(">f", bytes([t[d], t[d+1], t[d+3], t[d+4]]))[0]

def _grove_scd30():
    return _grove_obj("scd30", _CapteurSCD30)
# <<< pilote scd30
```

### `grove_scd41`

```python
# >>> pilote scd41
class _CapteurSCD41:
    ADR = 0x62

    def __init__(self):
        i2c.init()
        self._commande(0x3F86)   # arreter une mesure periodique en cours
        sleep(500)
        self._commande(0x3646)   # reinitialiser
        sleep(30)
        self._commande(0x21B1)   # demarrer la mesure periodique
        sleep(10)

    def _commande(self, commande):
        i2c.write(self.ADR, bytes([commande >> 8, commande & 0xFF]))

    def _pret(self):
        self._commande(0xE4B8)
        sleep(2)
        t = i2c.read(self.ADR, 3)
        return (((t[0] << 8) + t[1]) & 0x07FF) != 0

    def lire(self, grandeur):
        if not self._pret():
            return -1
        self._commande(0xEC05)
        sleep(2)
        t = i2c.read(self.ADR, 9)
        if grandeur == "co2":
            return (t[0] << 8) + t[1]
        if grandeur == "temperature":
            return ((t[3] << 8) + t[4]) * 175.0 / 65535.0 - 45.0
        return ((t[6] << 8) + t[7]) * 100.0 / 65535.0

def _grove_scd41():
    return _grove_obj("scd41", _CapteurSCD41)
# <<< pilote scd41
```

### `grove_bmp280`

```python
# >>> pilote bmp280
class _CapteurBMP280:
    ADR = 0x77

    def __init__(self):
        i2c.init()
        i2c.write(self.ADR, bytes([0x88]))
        c = i2c.read(self.ADR, 24)
        mots = [c[2 * i] | (c[2 * i + 1] << 8) for i in range(12)]
        s = lambda v: v - 65536 if v > 32767 else v
        self.t = [mots[0], s(mots[1]), s(mots[2])]
        self.p = [mots[3]] + [s(v) for v in mots[4:12]]
        i2c.write(self.ADR, bytes([0xF5, 0x00]))
        i2c.write(self.ADR, bytes([0xF4, 0x27]))      # x1 temperature, x1 pression, mode normal
        sleep(10)

    def _lire(self):
        i2c.write(self.ADR, bytes([0xF7]))
        d = i2c.read(self.ADR, 6)
        adc_p = (d[0] << 12) | (d[1] << 4) | (d[2] >> 4)
        adc_t = (d[3] << 12) | (d[4] << 4) | (d[5] >> 4)
        T1, T2, T3 = self.t
        v1 = (adc_t / 16384 - T1 / 1024) * T2
        v2 = (adc_t / 131072 - T1 / 8192) ** 2 * T3
        fin = v1 + v2
        temperature = fin / 5120
        P1, P2, P3, P4, P5, P6, P7, P8, P9 = self.p
        v1 = fin / 2 - 64000
        v2 = v1 * v1 * P6 / 32768 + v1 * P5 * 2
        v2 = v2 / 4 + P4 * 65536
        v1 = (P3 * v1 * v1 / 524288 + P2 * v1) / 524288
        v1 = (1 + v1 / 32768) * P1
        if v1 == 0:
            return temperature, 0
        p = (1048576 - adc_p - v2 / 4096) * 6250 / v1
        p = p + (P9 * p * p / 2147483648 + p * P8 / 32768 + P7) / 16
        return temperature, p / 100

    def mesure(self, grandeur):
        temperature, pression = self._lire()
        if grandeur == "temperature":
            return round(temperature, 1)
        if grandeur == "altitude":
            return round(44330 * (1 - (pression / 1013.25) ** (1 / 5.255)), 1)
        return round(pression, 1)

def _grove_bmp280():
    return _grove_obj("bmp280", _CapteurBMP280)
# <<< pilote bmp280
```

### `grove_sgp30`

```python
# >>> pilote sgp30
class _CapteurSGP30:
    ADR = 0x58

    def __init__(self):
        i2c.init()
        i2c.write(self.ADR, bytes([0x20, 0x03]))
        sleep(10)

    def mesure(self, grandeur):
        i2c.write(self.ADR, bytes([0x20, 0x08]))
        sleep(12)
        d = i2c.read(self.ADR, 6)
        if grandeur == "cov":
            return (d[3] << 8) | d[4]
        return (d[0] << 8) | d[1]

def _grove_sgp30():
    return _grove_obj("sgp30", _CapteurSGP30)
# <<< pilote sgp30
```

### `grove_rtc`

```python
# >>> pilote rtc
class _HorlogeRTC:
    ADR = 0x68

    def __init__(self):
        i2c.init()

    def regler(self, annee, mois, jour, heure, minute, seconde):
        bcd = lambda v: (int(v) // 10) * 16 + int(v) % 10
        i2c.write(self.ADR, bytes([0, bcd(seconde) & 0x7F, bcd(minute), bcd(heure) & 0x3F, 1,
                                   bcd(jour), bcd(mois), bcd(int(annee) % 100)]))

    def _lire(self):
        i2c.write(self.ADR, bytes([0]))
        d = i2c.read(self.ADR, 7)
        dec = lambda v: (v >> 4) * 10 + (v & 0x0F)
        return {"seconde": dec(d[0] & 0x7F), "minute": dec(d[1]), "heure": dec(d[2] & 0x3F),
                "jour": dec(d[4]), "mois": dec(d[5] & 0x1F), "annee": 2000 + dec(d[6])}

    def lire(self, champ):
        return self._lire()[champ]

    def texte(self):
        t = self._lire()
        deux = lambda v: ("0" + str(v))[-2:]
        return deux(t["heure"]) + ":" + deux(t["minute"]) + ":" + deux(t["seconde"])

def _grove_rtc():
    return _grove_obj("rtc", _HorlogeRTC)
# <<< pilote rtc
```

### `grove_joystick`

```python
# >>> pilote joystick
def _grove_joystick(bx, by, direction):
    x = bx.read_analog()
    y = by.read_analog()
    if direction == "gauche":
        return x < 350
    if direction == "droite":
        return x > 700
    if direction == "bas":
        return y < 350
    if direction == "haut":
        return y > 700
    return 350 <= x <= 700 and 350 <= y <= 700
# <<< pilote joystick
```

### `grove_barreled`

```python
# >>> pilote barreled
class _BarreLED:
    def __init__(self, donnee, horloge):
        self.d = donnee
        self.h = horloge
        self.etat_h = 0
        self.h.write_digital(0)
        self.leds = [0] * 10
        self._afficher()

    def _envoyer(self, valeur):
        for i in range(16):
            self.d.write_digital((valeur >> (15 - i)) & 1)
            self.etat_h = 1 - self.etat_h
            self.h.write_digital(self.etat_h)

    def _afficher(self):
        self._envoyer(0)
        for i in range(10):
            self._envoyer(0xFF if self.leds[i] else 0)
        self._envoyer(0)
        self._envoyer(0)
        self.d.write_digital(0)
        sleep(1)
        for i in range(4):
            self.d.write_digital(1)
            self.d.write_digital(0)

    def niveau(self, n):
        n = max(0, min(10, int(n)))
        self.leds = [1 if i < n else 0 for i in range(10)]
        self._afficher()

    def led(self, numero, etat):
        numero = int(numero)
        if 1 <= numero <= 10:
            self.leds[numero - 1] = 1 if etat else 0
            self._afficher()

def _grove_barre(donnee, horloge):
    return _grove_obj("barre" + str(id(donnee)), lambda: _BarreLED(donnee, horloge))
# <<< pilote barreled
```

### `grove_teinte`

```python
# >>> pilote teinte
_grove_lum = [100]

def _grove_teinte(couleur):
    f = _grove_lum[0] / 100
    return (int(((couleur >> 16) & 255) * f),
            int(((couleur >> 8) & 255) * f),
            int((couleur & 255) * f))

# Par defaut : broche P1, 16 LED.
def _grove_ruban():
    return _grove_obj("ruban", lambda: _NeoPixelMB(pin1, 16))
# <<< pilote teinte
```

### `grove_mp3`

```python
# >>> pilote mp3
_mp3_vol = 20
_mp3_temps = -1000

def _mp3_envoyer(rx, tx, octets):
    global _mp3_temps
    attente = 100 - (running_time() - _mp3_temps)
    if attente > 0:
        sleep(attente)
    n = len(octets) + 2
    trame = bytes([0x7E, n] + octets + [(n + sum(octets)) & 0xFF, 0xEF])
    uart.init(9600, tx=tx, rx=rx)
    uart.write(trame)
    sleep(15)
    uart.init(115200)
    _mp3_temps = running_time()

def _mp3_volume(rx, tx, v):
    global _mp3_vol
    _mp3_vol = max(0, min(31, int(v)))
    _mp3_envoyer(rx, tx, [0xAE, _mp3_vol])

def _mp3_ordre(rx, tx, ordre):
    if ordre == "volume+":
        _mp3_volume(rx, tx, _mp3_vol + 2)
    elif ordre == "volume-":
        _mp3_volume(rx, tx, _mp3_vol - 2)
    else:
        _mp3_envoyer(rx, tx, [{"lecture_pause": 0xAA, "stop": 0xAB, "suivant": 0xAC, "precedent": 0xAD}[ordre]])

def _mp3_piste(rx, tx, n):
    n = max(1, int(n))
    _mp3_envoyer(rx, tx, [0xA2, (n >> 8) & 0xFF, n & 0xFF])

def _mp3_mode(rx, tx, mode):
    _mp3_envoyer(rx, tx, [0xAF, int(mode)])
# <<< pilote mp3
```

### `grove_relais`

```python
# >>> pilote relais
def _grove_relais(broche, etat):
    broche.write_digital(1 if etat else 0)
# <<< pilote relais
```

### `grove_drv8830`

```python
# >>> pilote drv8830
# Canal 1 : adresse 8 bits 0xCA, canal 2 : 0xC0, decalees d un bit.
_DRV_ADR = {1: 0x65, 2: 0x60}

def _grove_moteur_ecrire(canal, registre, valeur):
    i2c.init()
    i2c.write(_DRV_ADR[canal], bytes([registre, valeur]))

def _grove_moteur_vitesse(canal, vitesse):
    vitesse = max(-63, min(63, int(vitesse)))
    _grove_moteur_ecrire(canal, 0x01, 0x80)   # effacer un defaut en attente
    sens = 0x01 if vitesse < 0 else 0x02
    _grove_moteur_ecrire(canal, 0x00, ((abs(vitesse) & 0x3F) << 2) | sens)

def _grove_moteur_arret(canal):
    _grove_moteur_ecrire(canal, 0x00, 0x00)

def _grove_moteur_frein(canal):
    _grove_moteur_ecrire(canal, 0x00, 0x03)

def _grove_moteur_effacer_defaut(canal):
    _grove_moteur_ecrire(canal, 0x01, 0x80)

def _grove_moteur_defaut(canal):
    i2c.init()
    i2c.write(_DRV_ADR[canal], bytes([0x01]))
    return i2c.read(_DRV_ADR[canal], 1)[0]
# <<< pilote drv8830
```

### `grove_pca9685`

```python
# >>> pilote pca9685
class _PiloteServos:
    def __init__(self, adresse=0x7F):
        self.adr = adresse
        i2c.init()
        self._ecrire(0x00, 0x10)          # veille, pour changer la frequence
        self._ecrire(0xFE, 121)           # 50 Hz
        self._ecrire(0x00, 0x00)
        sleep(5)
        self._ecrire(0x00, 0xA0)          # redemarrage, auto-increment

    def _ecrire(self, registre, valeur):
        i2c.write(self.adr, bytes([registre, valeur]))

    def _impulsion(self, voie, microsecondes):
        pas = int(max(500, min(2500, microsecondes)) * 4096 / 20000)
        i2c.write(self.adr, bytes([0x06 + 4 * voie, 0, 0, pas & 0xFF, pas >> 8]))

    def angle(self, voie, angle):
        voie = max(0, min(15, int(voie)))
        angle = max(0, min(180, int(angle)))
        self._impulsion(voie, 500 + angle * 2000 / 180)

    def continu(self, voie, vitesse):
        voie = max(0, min(15, int(voie)))
        vitesse = max(-100, min(100, int(vitesse)))
        self._impulsion(voie, 1500 + vitesse * 10)

def _grove_servos():
    return _grove_obj("pca9685", _PiloteServos)
# <<< pilote pca9685
```

### `grove_potentiometre`

```python
# >>> pilote potentiometre
def _grove_potentiometre(broche, unite):
    v = broche.read_analog()
    if unite == "angle":
        return round(v * 300 / 1023)
    if unite == "pourcent":
        return round(v * 100 / 1023)
    return v
# <<< pilote potentiometre
```

### `grove_ultrason`

```python
# >>> pilote ultrason
def _grove_echo_us(broche):
    broche.write_digital(0)
    time.sleep_us(2)
    broche.write_digital(1)
    time.sleep_us(10)
    broche.write_digital(0)
    broche.set_pull(broche.NO_PULL)
    # 30 ms de patience : au-dela, plus rien ne revient (~5 m)
    return machine.time_pulse_us(machine.Pin(broche.n, machine.Pin.IN), 1, 30000)

def _grove_distance_cm(broche):
    duree = _grove_echo_us(broche)
    return 0 if duree < 0 else duree // 58

def _grove_distance_pouces(broche):
    duree = _grove_echo_us(broche)
    return 0 if duree < 0 else duree // 148
# <<< pilote ultrason
```

### `def_wifi`

```python
_wifi = network.WLAN(network.STA_IF)
def connecter_wifi(ssid, mot_de_passe, delai=10):
    _wifi.active(True)
    if not _wifi.isconnected():
        _wifi.connect(ssid, mot_de_passe)
        debut = time.time()
        while not _wifi.isconnected() and time.time() - debut < delai:
            time.sleep(0.2)
    return _wifi.isconnected()
```

### `def_reseau`

```python
_point_acces = None
def interface_active():
    # La carte en point d'acces repond par cette interface, sinon par son Wi-Fi client.
    if _point_acces and not _wifi.isconnected():
        return _point_acces
    return _wifi
def creer_point_acces(ssid, mot_de_passe):
    global _point_acces
    _point_acces = network.WLAN(network.AP_IF)
    _point_acces.active(True)
    _point_acces.config(essid=ssid, password=mot_de_passe, authmode=3)
def info_reseau(quoi):
    i = interface_active()
    if quoi == "mac":
        return ":".join("%02X" % o for o in i.config("mac"))
    return i.ifconfig()[1 if quoi == "masque" else 2]
```

### `def_udp`

```python
message_reseau = ""
expediteur_reseau = ""
_udp = None
def prise_udp():
    global _udp
    if _udp is None:
        _udp = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        _udp.bind(("0.0.0.0", 5005))
        _udp.setblocking(False)
    return _udp
def envoyer_reseau(message, ip):
    prise_udp().sendto(str(message).encode(), (str(ip), 5005))
def recevoir_reseau():
    global message_reseau, expediteur_reseau
    try:
        donnees, origine = prise_udp().recvfrom(256)
    except OSError:
        return False
    message_reseau = donnees.decode()
    expediteur_reseau = origine[0]
    return True
```

### `def_http`

```python
try:
    import urequests as requests
except ImportError:
    import requests
def lire_page(url):
    reponse = requests.get(url)
    texte = reponse.text
    reponse.close()
    return texte
```

### `def_cesar`

```python
def cesar(texte, cle):
    resultat = ""
    for c in str(texte):
        if "a" <= c <= "z":
            c = chr((ord(c) - 97 + cle) % 26 + 97)
        elif "A" <= c <= "Z":
            c = chr((ord(c) - 65 + cle) % 26 + 65)
        resultat += c
    return resultat
```

### `first_index`

```python
def first_index(my_list, elem):
    try: index = my_list.index(elem) + 1
    except: index = 0
    return index
```

### `lists_sort`

```python
def lists_sort(my_list, type, reverse):
    def try_float(s):
        try:
            return float(s)
        except:
            return 0
    key_funcs = {
        "NUMERIC": try_float,
        "TEXT": str,
        "IGNORE_CASE": lambda s: str(s).lower()
    }
    key_func = key_funcs[type]
    list_cpy = list(my_list)
    return sorted(list_cpy, key=key_func, reverse=reverse)
```

### Imports utilisés

```python
from thingz import accelerometer
from thingz import button_a
from thingz import compass
from thingz import display
from thingz import led
from thingz import radio
from thingz import sound
from thingz import temperature
from thingz import touch_n
import dht
import machine
import math
import neopixel
import network
import random
import socket
import struct
import time
```

---

## Annexe C — Exemples de données

### Fichier programme (.json) avec plan de réseau (programme « station » : envoie la température à 192.168.1.11 toutes les 5 s)

```json
{
 "application": "EasyBloc Galaxia",
 "version": 1,
 "nom": "station",
 "montage": null,
 "reseau": {
  "appareils": [
   {
    "id": "pcp",
    "type": "pc",
    "nom": "PC professeur",
    "x": 60,
    "y": 40,
    "ip": "192.168.1.20",
    "masque": "255.255.255.0",
    "passerelle": ""
   },
   {
    "id": "pce",
    "type": "pc",
    "nom": "PC élève",
    "x": 60,
    "y": 160,
    "ip": "192.168.1.21",
    "masque": "255.255.255.0",
    "passerelle": ""
   },
   {
    "id": "imp",
    "type": "pc",
    "nom": "Imprimante",
    "x": 60,
    "y": 280,
    "ip": "192.168.1.30",
    "masque": "255.255.255.0",
    "passerelle": ""
   },
   {
    "id": "sw",
    "type": "switch",
    "nom": "Commutateur",
    "x": 300,
    "y": 160
   },
   {
    "id": "ga",
    "type": "galaxia",
    "nom": "Galaxia salle A",
    "x": 540,
    "y": 60,
    "carte": "Carte 1",
    "ip": "192.168.1.10",
    "masque": "255.255.255.0",
    "passerelle": ""
   },
   {
    "id": "gb",
    "type": "galaxia",
    "nom": "Galaxia salle B",
    "x": 540,
    "y": 260,
    "carte": "Carte 2",
    "ip": "192.168.1.11",
    "masque": "255.255.255.0",
    "passerelle": ""
   }
  ],
  "liens": [
   {
    "id": "l1",
    "a": "pcp",
    "b": "sw"
   },
   {
    "id": "l2",
    "a": "pce",
    "b": "sw"
   },
   {
    "id": "l3",
    "a": "imp",
    "b": "sw"
   },
   {
    "id": "l4",
    "a": "ga",
    "b": "sw"
   },
   {
    "id": "l5",
    "a": "gb",
    "b": "sw"
   }
  ]
 },
 "blocks": {
  "languageVersion": 0,
  "blocks": [
   {
    "type": "g_au_demarrage",
    "x": 30,
    "y": 30,
    "inputs": {
     "DO": {
      "block": {
       "type": "g_wifi_connecter",
       "inputs": {
        "SSID": {
         "block": {
          "type": "text",
          "fields": {
           "TEXT": "Labo-Techno"
          }
         }
        },
        "MDP": {
         "block": {
          "type": "text",
          "fields": {
           "TEXT": "mot de passe"
          }
         }
        }
       }
      }
     }
    }
   },
   {
    "type": "g_toujours",
    "x": 30,
    "y": 170,
    "inputs": {
     "DO": {
      "block": {
       "type": "g_reseau_envoyer",
       "inputs": {
        "VALUE": {
         "block": {
          "type": "g_temperature"
         }
        },
        "IP": {
         "block": {
          "type": "text",
          "fields": {
           "TEXT": "192.168.1.11"
          }
         }
        }
       },
       "next": {
        "block": {
         "type": "g_attendre",
         "fields": {
          "UNITE": "s"
         },
         "inputs": {
          "TEMPS": {
           "block": {
            "type": "math_number",
            "fields": {
             "NUM": 5
            }
           }
          }
         }
        }
       }
      }
     }
    }
   }
  ]
 }
}
```

### Programmes MicroPython complets produits par genererPython (station, puis afficheur avec chapeau sondé)

```python
import network
import time
import socket
from thingz import temperature

_wifi = network.WLAN(network.STA_IF)
def connecter_wifi(ssid, mot_de_passe, delai=10):
    _wifi.active(True)
    if not _wifi.isconnected():
        _wifi.connect(ssid, mot_de_passe)
        debut = time.time()
        while not _wifi.isconnected() and time.time() - debut < delai:
            time.sleep(0.2)
    return _wifi.isconnected()

_point_acces = None
def interface_active():
    # La carte en point d'acces repond par cette interface, sinon par son Wi-Fi client.
    if _point_acces and not _wifi.isconnected():
        return _point_acces
    return _wifi
def creer_point_acces(ssid, mot_de_passe):
    global _point_acces
    _point_acces = network.WLAN(network.AP_IF)
    _point_acces.active(True)
    _point_acces.config(essid=ssid, password=mot_de_passe, authmode=3)
def info_reseau(quoi):
    i = interface_active()
    if quoi == "mac":
        return ":".join("%02X" % o for o in i.config("mac"))
    return i.ifconfig()[1 if quoi == "masque" else 2]

message_reseau = ""
expediteur_reseau = ""
_udp = None
def prise_udp():
    global _udp
    if _udp is None:
        _udp = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        _udp.bind(("0.0.0.0", 5005))
        _udp.setblocking(False)
    return _udp
def envoyer_reseau(message, ip):
    prise_udp().sendto(str(message).encode(), (str(ip), 5005))
def recevoir_reseau():
    global message_reseau, expediteur_reseau
    try:
        donnees, origine = prise_udp().recvfrom(256)
    except OSError:
        return False
    message_reseau = donnees.decode()
    expediteur_reseau = origine[0]
    return True

# Au démarrage
connecter_wifi(str('Labo-Techno'), str('mot de passe'))

# Répéter indéfiniment
while True:
    envoyer_reseau(temperature(), '192.168.1.11')
    time.sleep(5)
```

```python
import network
import time
import socket

_wifi = network.WLAN(network.STA_IF)
def connecter_wifi(ssid, mot_de_passe, delai=10):
    _wifi.active(True)
    if not _wifi.isconnected():
        _wifi.connect(ssid, mot_de_passe)
        debut = time.time()
        while not _wifi.isconnected() and time.time() - debut < delai:
            time.sleep(0.2)
    return _wifi.isconnected()

_point_acces = None
def interface_active():
    # La carte en point d'acces repond par cette interface, sinon par son Wi-Fi client.
    if _point_acces and not _wifi.isconnected():
        return _point_acces
    return _wifi
def creer_point_acces(ssid, mot_de_passe):
    global _point_acces
    _point_acces = network.WLAN(network.AP_IF)
    _point_acces.active(True)
    _point_acces.config(essid=ssid, password=mot_de_passe, authmode=3)
def info_reseau(quoi):
    i = interface_active()
    if quoi == "mac":
        return ":".join("%02X" % o for o in i.config("mac"))
    return i.ifconfig()[1 if quoi == "masque" else 2]

message_reseau = ""
expediteur_reseau = ""
_udp = None
def prise_udp():
    global _udp
    if _udp is None:
        _udp = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        _udp.bind(("0.0.0.0", 5005))
        _udp.setblocking(False)
    return _udp
def envoyer_reseau(message, ip):
    prise_udp().sendto(str(message).encode(), (str(ip), 5005))
def recevoir_reseau():
    global message_reseau, expediteur_reseau
    try:
        donnees, origine = prise_udp().recvfrom(256)
    except OSError:
        return False
    message_reseau = donnees.decode()
    expediteur_reseau = origine[0]
    return True

# Au démarrage
connecter_wifi(str('Labo-Techno'), str('mot de passe'))

# Répéter indéfiniment
while True:
    if recevoir_reseau():
        print(str('Température :') + ' ' + str(message_reseau))
```

### Exercice à règle de blocs (2.1 « Clignotant »)

```json
{
 "id": "2.1",
 "titre": "Clignotant",
 "consigne": "Fais clignoter la LED sans fin : allumée une seconde, éteinte une seconde.",
 "indices": [
  "Ce qui doit se répéter sans fin va dans « répéter indéfiniment ».",
  "Il faut allumer, attendre, éteindre, attendre : le bloc « attendre … » est dans « Temps ».",
  "Dans « répéter indéfiniment » : « allumer la LED en … », « attendre 1 seconde », « éteindre la LED », « attendre 1 seconde »."
 ],
 "regle": {
  "tous": [
   {
    "bloc": "g_led_couleur",
    "ancetre": "g_toujours"
   },
   {
    "bloc": "g_led_eteindre",
    "ancetre": "g_toujours"
   },
   {
    "bloc": "g_attendre",
    "ancetre": "g_toujours",
    "min": 2
   }
  ]
 },
 "solution": {
  "blocks": [
   {
    "type": "g_au_demarrage",
    "x": 30,
    "y": 30
   },
   {
    "type": "g_toujours",
    "inputs": {
     "DO": {
      "block": {
       "type": "g_led_couleur",
       "fields": {
        "COULEUR": "#ff0000"
       },
       "next": {
        "block": {
         "type": "g_attendre",
         "fields": {
          "UNITE": "s"
         },
         "inputs": {
          "TEMPS": {
           "block": {
            "type": "math_number",
            "fields": {
             "NUM": 1
            }
           }
          }
         },
         "next": {
          "block": {
           "type": "g_led_eteindre",
           "next": {
            "block": {
             "type": "g_attendre",
             "fields": {
              "UNITE": "s"
             },
             "inputs": {
              "TEMPS": {
               "block": {
                "type": "math_number",
                "fields": {
                 "NUM": 1
                }
               }
              }
             }
            }
           }
          }
         }
        }
       }
      }
     }
    },
    "x": 30,
    "y": 230
   }
  ]
 }
}
```

### Exercice de la vue Réseau (9.5 « Le rôle du routeur », plans de départ et solution)

```json
{
 "id": "9.5",
 "titre": "Le rôle du routeur",
 "consigne": "Le PC distant (172.16.0.10) est dans un autre réseau, derrière le Routeur 2. Complète les tables de routage pour que Galaxia 1 réussisse un ping vers lui (aller ET retour).",
 "indices": [
  "Un routeur connaît seulement les réseaux qui lui sont directement reliés ; pour les autres, il lui faut une ligne dans sa table de routage.",
  "Le Routeur doit savoir que 172.16.0.0 se joint par 192.168.9.2 ; le Routeur 2 doit savoir, pour la réponse, que 192.168.1.0 se joint par 192.168.9.1.",
  "Routeur : ajouter la route 172.16.0.0 / 255.255.255.0 → 192.168.9.2. Routeur 2 : ajouter 192.168.1.0 / 255.255.255.0 → 192.168.9.1. Puis ping de Galaxia 1 vers 172.16.0.10."
 ],
 "regle": {
  "reseau": {
   "ping": {
    "de": "Galaxia 1",
    "vers": "172.16.0.10"
   }
  }
 },
 "points": 2,
 "depart_reseau": {
  "appareils": [
   {
    "id": "g1",
    "type": "galaxia",
    "nom": "Galaxia 1",
    "x": 60,
    "y": 40,
    "ip": "192.168.1.10",
    "masque": "255.255.255.0",
    "passerelle": "192.168.1.1"
   },
   {
    "id": "g2",
    "type": "galaxia",
    "nom": "Galaxia 2",
    "x": 60,
    "y": 160,
    "ip": "192.168.1.11",
    "masque": "255.255.255.0",
    "passerelle": "192.168.1.1"
   },
   {
    "id": "pc",
    "type": "pc",
    "nom": "PC prof",
    "x": 60,
    "y": 280,
    "ip": "192.168.1.20",
    "masque": "255.255.255.0",
    "passerelle": "192.168.1.1"
   },
   {
    "id": "sw",
    "type": "switch",
    "nom": "Switch",
    "x": 280,
    "y": 160
   },
   {
    "id": "r1",
    "type": "routeur",
    "nom": "Routeur",
    "x": 480,
    "y": 160,
    "interfaces": {
     "l4": {
      "ip": "192.168.1.1",
      "masque": "255.255.255.0"
     },
     "l5": {
      "ip": "10.0.0.1",
      "masque": "255.255.255.0"
     },
     "l6": {
      "ip": "192.168.9.1",
      "masque": "255.255.255.0"
     }
    },
    "routes": []
   },
   {
    "id": "sv",
    "type": "serveur",
    "nom": "Serveur",
    "x": 700,
    "y": 160,
    "page": "Météo du jour : soleil, 21 °C",
    "ip": "10.0.0.5",
    "masque": "255.255.255.0",
    "passerelle": "10.0.0.1"
   },
   {
    "id": "r2",
    "type": "routeur",
    "nom": "Routeur 2",
    "x": 480,
    "y": 320,
    "interfaces": {
     "l6": {
      "ip": "192.168.9.2",
      "masque": "255.255.255.0"
     },
     "l7": {
      "ip": "172.16.0.1",
      "masque": "255.255.255.0"
     }
    },
    "routes": []
   },
   {
    "id": "p2",
    "type": "pc",
    "nom": "PC distant",
    "x": 700,
    "y": 320,
    "ip": "172.16.0.10",
    "masque": "255.255.255.0",
    "passerelle": "172.16.0.1"
   }
  ],
  "liens": [
   {
    "id": "l1",
    "a": "g1",
    "b": "sw"
   },
   {
    "id": "l2",
    "a": "g2",
    "b": "sw"
   },
   {
    "id": "l3",
    "a": "pc",
    "b": "sw"
   },
   {
    "id": "l4",
    "a": "sw",
    "b": "r1"
   },
   {
    "id": "l5",
    "a": "r1",
    "b": "sv"
   },
   {
    "id": "l6",
    "a": "r1",
    "b": "r2"
   },
   {
    "id": "l7",
    "a": "r2",
    "b": "p2"
   }
  ]
 },
 "solution_reseau": {
  "appareils": [
   {
    "id": "g1",
    "type": "galaxia",
    "nom": "Galaxia 1",
    "x": 60,
    "y": 40,
    "ip": "192.168.1.10",
    "masque": "255.255.255.0",
    "passerelle": "192.168.1.1"
   },
   {
    "id": "g2",
    "type": "galaxia",
    "nom": "Galaxia 2",
    "x": 60,
    "y": 160,
    "ip": "192.168.1.11",
    "masque": "255.255.255.0",
    "passerelle": "192.168.1.1"
   },
   {
    "id": "pc",
    "type": "pc",
    "nom": "PC prof",
    "x": 60,
    "y": 280,
    "ip": "192.168.1.20",
    "masque": "255.255.255.0",
    "passerelle": "192.168.1.1"
   },
   {
    "id": "sw",
    "type": "switch",
    "nom": "Switch",
    "x": 280,
    "y": 160
   },
   {
    "id": "r1",
    "type": "routeur",
    "nom": "Routeur",
    "x": 480,
    "y": 160,
    "interfaces": {
     "l4": {
      "ip": "192.168.1.1",
      "masque": "255.255.255.0"
     },
     "l5": {
      "ip": "10.0.0.1",
      "masque": "255.255.255.0"
     },
     "l6": {
      "ip": "192.168.9.1",
      "masque": "255.255.255.0"
     }
    },
    "routes": [
     {
      "reseau": "172.16.0.0",
      "masque": "255.255.255.0",
      "via": "192.168.9.2"
     }
    ]
   },
   {
    "id": "sv",
    "type": "serveur",
    "nom": "Serveur",
    "x": 700,
    "y": 160,
    "page": "Météo du jour : soleil, 21 °C",
    "ip": "10.0.0.5",
    "masque": "255.255.255.0",
    "passerelle": "10.0.0.1"
   },
   {
    "id": "r2",
    "type": "routeur",
    "nom": "Routeur 2",
    "x": 480,
    "y": 320,
    "interfaces": {
     "l6": {
      "ip": "192.168.9.2",
      "masque": "255.255.255.0"
     },
     "l7": {
      "ip": "172.16.0.1",
      "masque": "255.255.255.0"
     }
    },
    "routes": [
     {
      "reseau": "192.168.1.0",
      "masque": "255.255.255.0",
      "via": "192.168.9.1"
     }
    ]
   },
   {
    "id": "p2",
    "type": "pc",
    "nom": "PC distant",
    "x": 700,
    "y": 320,
    "ip": "172.16.0.10",
    "masque": "255.255.255.0",
    "passerelle": "172.16.0.1"
   }
  ],
  "liens": [
   {
    "id": "l1",
    "a": "g1",
    "b": "sw"
   },
   {
    "id": "l2",
    "a": "g2",
    "b": "sw"
   },
   {
    "id": "l3",
    "a": "pc",
    "b": "sw"
   },
   {
    "id": "l4",
    "a": "sw",
    "b": "r1"
   },
   {
    "id": "l5",
    "a": "r1",
    "b": "sv"
   },
   {
    "id": "l6",
    "a": "r1",
    "b": "r2"
   },
   {
    "id": "l7",
    "a": "r2",
    "b": "p2"
   }
  ]
 },
 "ouvrir_reseau": true
}
```

