# État du projet : EasyBloc Galaxia (V0.9, 29/11/2026)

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
| `js/blocs2.js` | Blocs V0.2 (modèle : boîte à outils Galaxia de l'éditeur blocs) : dessin à l'écran, compteurs d'appuis, gestes, inclinaison, servomoteurs, buzzer, Neopixel, ultrasons, DHT, modules Grove simples, Wi-Fi, HTTP, conversion d'échelle |
| `js/boite.js` | Boîte à outils (catégories) |
| `js/simulateur.js` | Simulation : écran 160 × 128 dessiné au double (console, graphique ou dessin), LED, boutons A/B, touches N/S/E/O, capteurs, son, radio, broches |
| `js/serie.js` | Web Serial : connexion, console, téléversement dans `code.py` par REPL brut |
| `js/app.js` | Espace de travail, liaisons bandeau ↔ Galaxia : menus, fichiers (.json, .py, capture .png), panneaux, console, simulation, téléversement |
| `app.py` / `lancer_projet.bat` | Serveur local sans cache, port 8031 |
| `lib/` | Blockly 13.5.1 (copie locale, plus `javascript_compressed.js` et le champ couleur `field_colour.js`), police Inter |

## Origine de l'API

Relevée le 28/11/2026 dans le code public de play.thingz.co (générateur « galaxia_micropython » 1.0.97), car la
documentation officielle n'était pas accessible : `from thingz import led, button_a, button_b, touch_n/s/e/w,
accelerometer, compass, sound, radio, temperature, display`. Exemples : `led.set_colors(r, v, b)`,
`button_a.was_pressed()`, `button_a.on_button_pressed(f)`, `touch_n.on_touch_touched(f)`,
`accelerometer.on_gesture("shake", f)`, `compass.heading()`, `led.read_light_level()`, `sound.set_frequency(f)`,
`radio.receive()`, `display.plot.add_point(v)`. Les broches passent par `machine` (`machine.Pin.P0`, etc.).
L'éditeur officiel écrit le programme dans **code.py** par Web Serial : c'est aussi ce que fait EasyBloc.

## Blocs V0.2 (d'après l'éditeur blocs, 28/11/2026)

Repris de la boîte à outils Galaxia de l'éditeur blocs (blocs relevés, générateurs réécrits pour EasyBloc) :
`display.raw.Text(x, y, texte, 0xRRGGBB).show(True)`, `display.raw.Rect(...)`, `led.set_red(v)`, `button_a.get_presses()`,
`touch_n.get_touches()`, `accelerometer.current_gesture()`, `compass.calibrate()`. Écran : 160 × 128 pixels (valeur
utilisée par le simulateur de l'éditeur blocs). Les modules externes utilisent les modules MicroPython standard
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

## Ports Grove intégrés V0.6 (photo du dos de la carte, fournie par l'utilisateur)

La photo du dos montre deux ports Grove soudés : **Grove 1 (P19/P20)** à gauche (GND, 5V, P20, P19) et **Grove 2
(P7/P6)** à droite (P7, P6, 5V, GND), ainsi qu'une prise audio In/Out, le capteur de lumière et la LED, l'accéléromètre,
le magnétomètre, l'USB et le module « Microcontrôleur et Wi-Fi ». Le connecteur doré (5 trous, rangée de contacts) a le
format micro:bit, ce qui renforce l'hypothèse de l'enfichage dans les cartes d'extension (à essayer).
Vus de face, Grove 2 est sur le bord gauche et Grove 1 sur le bord droit : c'est ainsi qu'ils sont dessinés.
Dans le montage : nouveau choix « Galaxia seule (ports Grove intégrés) » ; un module sur P6/P7 ou P19/P20 est toujours
câblé sur le port de la Galaxia, même avec une carte d'extension ; Galaxia seule, P0, P1 et P2 sont reliés par pinces
crocodile aux trous du connecteur, et une autre broche est signalée « carte d'extension nécessaire ».
Câblage automatique (bouton rouge du montage, clic droit sur un bloc) : il lisait seulement les broches « pin0 » de la
micro:bit et ne trouvait aucune broche dans les blocs Galaxia (« P0 ») ; corrigé. Il utilise aussi les ports Grove
intégrés, ne pénalise plus P6 et P7 (matrice de LED de la micro:bit) et préfère le signal principal de chaque port
(fil jaune : P7 sur Grove 2, P19 sur Grove 1) ; un module seul sur P6 ou P20 est signalé « 2e signal du port (fil blanc) ».
Vérifié : ultrasons et ruban sur P0 → ultrasons sur P7 (Galaxia seule) ou P1 (Grove Shield) ; ultrasons et servomoteur
sur P7 → servomoteur sur P19.
Ruban Neopixel dans le montage : seul « ruban Neopixel sur … » crée le ruban ; « Neopixel sur … allumer / éteindre »
s'y rattachent. Une broche différente de celle du ruban affiche l'alerte rouge, et « Câbler automatiquement » remet ces
blocs sur la broche du ruban (avant : deux rubans superposés, sans alerte). Un bloc Neopixel sans aucun ruban affiche
« ruban non défini », sans bouton de câblage (rien à déplacer).
Déplacement des modules du montage (glisser à la souris) : il fonctionnait, sauf pour le ruban, fixe au-dessus de la
carte dans la version micro:bit ; le ruban se déplace désormais aussi (son câble suit). Les places, les couleurs des
modules et la carte d'extension sont enregistrées avec le programme (sauvegarde automatique et fichier .json, clé
« montage ») et restaurées à l'ouverture ; « Nouveau projet » les efface.
Disposition du montage : les places choisies à la souris valent pour une carte d'extension (changer de carte repart du
rangement automatique) ; menu Carte > « Disposition automatique » les efface. Les colonnes de gauche et de droite
commencent à hauteur de la Galaxia (module d'un port Grove intégré à côté de son port), avec libellés sur le côté
extérieur (ils étaient traversés par les câbles voisins). Galaxia seule : un ruban relié par pinces se range sous la
carte. Vérifié sur Galaxia seule, Grove Shield et BitMaker avec DHT11 (P7), ultrasons (P1), LED (P0), ruban (P2).
À vérifier : Grove 1 porte-t-il le bus I2C (P19 = SCL, P20 = SDA comme sur la micro:bit) ?

## Catégorie Grove (V0.8 : lot 1 ; V0.9 : lots 2 et 3)

Source : la catégorie Grove d'EasyBloc micro:bit (`Easybloc_ts_microbit/un.js`, commit 5a2868d) ; aucun dossier
« blockly_ts_grove » n'existe. Lot 1 (24 blocs, `js/grove.js`) : LED, ruban RGB, buzzer, relais, ultrasons, joystick,
potentiomètre, bouton poussoir (dont « lorsque … est appuyé »), capteur de lumière, détecteur de mouvement.
Principe : définitions, générateurs et pilotes **repris tels quels** de la micro:bit ; ils écrivent du code micro:bit
(`pin0.write_digital`, `read_analog` 0–1023, `sleep`, `neopixel`), rendu exécutable par la **couche de compatibilité
micro:bit** ajoutée au programme (`_BrocheMB` sur machine.Pin/PWM/ADC, `_NeoPixelMB`, `sleep`, `running_time`).
Adaptations : broches de la Galaxia (valeurs « pin0 »…), ultrasons via machine.Pin, « lorsque le bouton poussoir » sondé
dans la boucle principale. Simulation (curseurs joystick X/Y ajoutés), montage et 23 fiches (textes et exemples de la
micro:bit, convertis) en place. La catégorie « Modules » (blocs Galaxia) reste, en attendant de décider des doublons.
À vérifier sur la carte : couche de compatibilité (ADC 12 bits ramené à 0–1023, MLI à 1 kHz), neopixel, time_pulse_us.
V0.9, lots 2 et 3 (`js/grove.js` regénéré : 75 blocs, sections Grove d'un.js sauf Kitronik et profil administrateur) :
afficheur 4 chiffres (TM1637), LCD, LCD RGB, OLED, barre de LED (MY9221), BMP280, SGP30, RTC DS1307, gestes PAJ7620,
AHT20/DHT20, DHT11/DHT22, couleur VEML6040, SCD30/SCD41, lecteur MP3 (WT2003S), moteurs DRV8830, PCA9685.
Compatibilité ajoutée : `i2c` au format micro:bit (machine.SoftI2C, SCL = P19, SDA = P20 : port Grove 1) et `uart`
(machine.UART 1 sur les broches du port choisi ; `uart.init(115200)` sans broches ne fait rien) ; `utime`/`ustruct`
remplacés par `time`/`struct`. DHT11/DHT22 : l'assembleur ARM de la micro:bit est remplacé par le module `dht` de
MicroPython (mesure espacée d'1 s / 2 s, -1 si échec). Ports à deux broches : Grove 2 (P7/P6) proposé en premier,
Grove 1 (P19/P20), paires P0/P1, P1/P2, P13/P14, P15/P16.
Simulation : état des modules dans `etat.grove` (simulateur.js : `S.d4`, `S.ecran`, `S.barre`, `S.mp3`, `S.moteurGrove`,
`S.rtc`…), affiché sous les broches et dans le montage (afficheur 4 chiffres, LCD RGB coloré, OLED, barre, servos
S0–S15) ; curseurs Pression, CO₂ et COV ajoutés ; le capteur de couleur voit la LED de la carte ; aucun geste simulé.
Montage : bus I2C sur le port Grove 1 en « Galaxia seule » (le câblage automatique n'y met plus d'autre module) ; la
carte par défaut du montage est « Galaxia seule ». Boîte à outils : sous-menus Grove de la micro:bit (ordre alphabétique).
Fiches : 75 fiches Grove (textes et exemples de la micro:bit ; simulateur, ports, DHT et UART adaptés à la Galaxia).
À vérifier sur la carte : SoftI2C sur P19/P20 (le port Grove 1 est-il bien relié au bus ?), UART 1 sur P7/P6, `dht`,
temps de réponse du TM1637 et du MY9221 par la couche `_BrocheMB`.

## Réseaux (programme de technologie cycle 4, projet de juin 2025)

Partie « La circulation de l'information dans un réseau informatique » (5e : composants et topologie d'un réseau local ;
4e : adresse IP fixe, dépannage, simulation ; 3e : Internet, routeur, serveur, chiffrement). `js/reseau.js` : 9 nouveaux
blocs (adresse IP fixe / masque / passerelle, masque-passerelle-MAC, réseaux visibles, point d'accès, envoyer à une
adresse IP, quand un message réseau est reçu, message reçu, adresse de l'expéditeur, chiffrer / déchiffrer César) et
nouvelle simulation des 4 blocs Wi-Fi d'origine. MicroPython : `network.WLAN` (STA et AP, `ifconfig`, `scan`,
`config('mac')`), messages en UDP sur le port 5005 (socket non bloquante sondée dans la boucle principale, comme la
radio), `urequests`. Simulation : box 192.168.1.1 (réseau 192.168.1.0/24, avec Internet) pour tout nom de Wi-Fi, sauf
les points d'accès des cartes simulées (192.168.4.0, sans Internet) ; adresse DHCP propre à chaque onglet ; cartes
reliées par BroadcastChannel (onglets, multi-éditeur) ; la console explique chaque échange et chaque panne (adresse
inconnue, hors réseau local, carte hors du réseau du Wi-Fi, passerelle fausse pour Internet, conflit d'adresses).
Exercices : niveau 8 « Réseaux » (7 exercices, dont un dépannage avec programme de départ faux) ; règle `textes`
ajoutée au moteur (motif d'un texte posé dans une entrée). 9 fiches d'aide nouvelles, 2 mises à jour.
Vérifié (navigateur, deux onglets) : message reçu par la bonne carte avec l'adresse de l'expéditeur ; messages perdus
expliqués ; requête Internet (trajet carte → box → Internet → serveur, HTTP/HTTPS) ; conflit d'adresses signalé une
fois de chaque côté ; César ; Python généré relu. **Non vérifié sur carte** : présence de `network`, `socket` et du mode
point d'accès dans le firmware Thingz MicroPython, UDP entre deux vraies cartes, adresse fixe avant connexion.

## Simulation de réseau type Filius (maquette A, lot 1 sur 3)

`js/reseau-vue.js` et `css/reseau.css` : vue plein écran sous la barre d'outils (bouton « Réseau » de la barre de la
simulation, Fichier > Simulation de réseau). Mode Conception : palette (Galaxia, ordinateur, commutateur, routeur,
serveur web), outil « Relier » (Wi-Fi en pointillés pour une Galaxia, câble sinon), déplacement à la souris, réglages de
l'appareil choisi (nom ; adresse IP, masque, passerelle d'un hôte ; adresse et masque de chaque interface d'un routeur
et sa table de routage ; page d'un serveur), champ faux encadré de rouge, Suppr pour effacer. Mode Simulation : ping ou
requête web d'un appareil vers une adresse ; paquet animé (orange à l'aller, vert au retour, rouge où il se perd) ;
journal des paquets étape par étape. Moteur : domaine de diffusion à travers les commutateurs, envoi direct ou à la
passerelle, routeurs (réseaux reliés puis table de routage, route la plus précise), 16 routeurs au plus ; pannes nommées
(pas d'adresse, passerelle hors réseau, adresse absente, pas de route, conflit d'adresses, réponse sans route de retour).
Réseau d'exemple : réseau local 192.168.1.0/24 (2 Galaxia, PC, switch), routeur, serveur 10.0.0.5. Le plan est enregistré
avec le programme (clé `reseau` du .json et de la sauvegarde automatique, app.js). Thèmes sombre / clair / contraste
élevé, `prefers-reduced-motion` respecté, éléments atteignables au clavier.
Vérifié (navigateur) : acheminement dans l'exemple (6 cas) et à deux routeurs (sans puis avec routes, aller et retour),
ping animé et journal, requête web, ajout et liaison à la souris, champ invalide signalé, enregistrement après
rechargement, thème clair.
Lot 2 (Galaxia reliées aux programmes) : chaque éditeur a une étiquette (« Carte 1 », « Carte 2 » dans le multi-éditeur,
sinon « Carte principale ») ; une Galaxia du plan s'associe à une étiquette (réglage « Programme exécuté »). Quand le
programme de cette carte tourne et qu'un plan l'associe, ses blocs passent par le plan (reseau.js) : « se connecter » prend
l'adresse fixée par le programme, sinon celle du plan ; « envoyer à l'adresse IP » est acheminé par le moteur du plan et
remis à la carte associée à la Galaxia d'arrivée ; « page web » interroge un serveur du plan (adresse IP ou nom). Le plan
de l'éditeur qui le détient est publié (canal `galaxia-plan-v1`, le plus récemment modifié fait foi) ; les cartes en
marche s'annoncent avec leur configuration, qui remplace celle du plan (adresse affichée en direct, « ▶ Carte 2 »).
Paquets des programmes animés sur le plan de l'éditeur qui le détient. Sans plan associé, le réseau simplifié (box,
Internet) reste en place. Disposition étroite (≤ 640 px, multi-éditeur). Vérifié dans le multi-éditeur : message carte 1
→ carte 2, page du serveur par le routeur, adresse absente, message vers un PC (ignoré), adresse fixée par le programme
de la carte 2 (l'ancienne ne répond plus, la nouvelle reçoit).
Lot 3 (exercices et aide) : niveau 9 « Simulation de réseau » (6 exercices : premier réseau local, ajouter un objet
connecté, panne d'adressage, programme dans le réseau, rôle du routeur, serveur web). Moteur d'exercices : règle `reseau`
(vérifiée par `EB_reseauVue.verifier` : appareils_min, ping, web aller-retour, sans_conflit, carte_associee, page_sauf),
plans `depart_reseau` / `solution_reseau`, vue ouverte au lancement (`ouvrir_reseau`), vérification relancée à chaque
modification du plan (événement `eb-reseau-change`). Page d'aide `aide/vue-reseau.html` (2 captures annotées A à F,
appareils, adresses, pannes, programmes), ouverte par Aide > « Aide : simulation de réseau » et le bouton « Aide » de la
vue. Correction : le calque des paquets survit au redessin périodique (l'animation disparaissait).
Vérifié : les 51 exercices (départ refusé, solution acceptée pour les 6 nouveaux) ; parcours réel de 9.3 (vue ouverte sur le
plan en panne, validation ★★★ après la seconde correction) ; page d'aide ouverte depuis la vue.

## Exercices pas à pas (V0.9)

Fichier > Exercices pas à pas. Moteur `js/exercices.js` repris tel quel d'EasyBloc micro:bit (panneau « Mission »,
3 indices, solution, validation automatique à chaque modification des blocs, étoiles, exercices déverrouillés dans
l'ordre, progression par élève dans le navigateur, export / import, mode évaluation noté sur 20) ; seuls les blocs de
départ changent (`g_au_demarrage` et `g_toujours`). Contenu propre à la Galaxia : `exercices.json`, **fabriqué** par
`outils/exercices/generer-exercices.py` (modifier le script puis le relancer) : 38 exercices en 7 niveaux (premiers pas,
temps, boutons / touches / gestes, décider et mémoriser, capteurs / graphique / radio, modules Grove, projets).
Vérifié : chaque solution se charge sans avertissement, satisfait sa règle et produit du Python et du code de simulation
sans erreur ; l'espace de départ vide ne satisfait aucune règle ; l'exercice 1.1 est validé (★★★) après la pose du bloc.
Non essayé : le mode évaluation (moteur identique à celui de la micro:bit).

## Tutoriel « Flasher MicroPython » (V0.9)

Aide > « Tutoriel : flasher MicroPython dans la carte » ouvre `aide/tuto-firmware.html` dans la fenêtre des fiches
(`window.ouvrirPageAide`, js/fiches.js). Sept étapes d'après l'outil en ligne de Thingz (play.thingz.co/firmware, relevé
le 29/11/2026 : projet « Micropython », version v2.0.21, geste bouton maintenu + branchement, Appairer, Mise à jour), trois
copies d'écran recadrées sous le bandeau du site, repères A à E (`aide/tuto-firmware/`), tableau des pannes courantes.
Non vérifié faute de carte : la fenêtre d'appairage Web Serial, le déroulement et la fin de la mise à jour (étapes 5 et 6
décrites d'après les messages de la page). Le paramètre `?micropython=true` ne présélectionne pas MicroPython : non cité.

## Pinces crocodile du montage (maquette C, 29/11/2026)

Chaque fil branché sur un trou de la Galaxia (P0, P1, P2, 3V, GND) ou sur une pastille de la Grove Shield se termine
par une pince crocodile dessinée (`dessinPince`, js/montage.js) : mâchoires dentées sur le trou, manchon de la couleur
du fil, étiquette de la broche. Les pinces sont dans le calque du dessus (`#montage-svg-haut`) : sous la carte, son
image les cachait. Vérifié dans le navigateur : Galaxia seule (P1, 3V, GND) et Grove Shield (P8, GND, 3V3).
Côté module, le câble Grove vers pinces (3 fils pour 4 contacts) a maintenant sa fiche Grove blanche dans la prise,
et chaque fil rejoint son contact d'après sa couleur (SIG jaune, VCC rouge, GND noir ; NC libre) ; avant, faute
d'autant de fils que de contacts, les fils arrivaient en vrac, sans fiche, et se croisaient.

## Exécutable Windows (V0.9)

`python -m PyInstaller --noconfirm app.spec` produit `dist/EasyBlocGalaxia_V0.9/` (exe + `_internal/`, 22 Mo) ;
distribuer le dossier entier, zippé (`dist/EasyBlocGalaxia_V0.9.zip`, 8 Mo) : mode dossier et non exe unique, que
Defender supprimait pour la micro:bit. `dist/` et `build/` ne sont pas suivis par git. `app.py` repris d'EasyBloc
micro:bit : port 8031 (lié aux programmes gardés par le navigateur), fenêtre Edge en mode application, pas de console,
arrêt automatique quand la dernière page est fermée (signal `/_vie` toutes les 5 s et `/_ferme`, envoyés par
`index.html` et `multi.html`), un second double-clic rouvre une fenêtre sur le serveur déjà lancé (`/_app`).
`EASYBLOC_SANS_FENETRE=1` lance le serveur seul (essais). Propriétés de l'exe : `version_info.txt` ; icône `icone.ico`.
Vérifié : exe lancé sans fenêtre, fichiers servis avec leurs types, interface complète dans le navigateur (blocs,
simulation, exercices, fiches), arrêt 3 s après la fermeture simulée de la page. Non vérifié : ouverture par Edge
(évitée pour ne pas ouvrir de fenêtre pendant l'essai), SmartScreen sur un autre poste, téléversement depuis l'exe.

## « Expliquer ce bloc » (fiches d'aide)

Clic droit sur un bloc > « Expliquer ce bloc » : la fiche `aide/<type>.html` s'ouvre dans une fenêtre intégrée
(js/fiches.js, repris d'un.js micro:bit) : à quoi sert le bloc, ce qu'il renvoie, comment l'utiliser, à savoir, et un
programme d'exemple dessiné, avec « Remplacer mon programme » / « Ajouter à mon programme ». Un bloc sans fiche montre
sa bulle d'aide. 193 fiches : tous les blocs de la boîte à outils.
Fabrication (outil non livré) : `outils/fiches/` repris de la micro:bit. Modifier `fiches-galaxia.js` (blocs Galaxia,
blocs standard rédigés ici, corrections) ; `fiches-standard.txt` contient 32 fiches standard reprises telles quelles de
la micro:bit (exemples traduits en blocs Galaxia par les aides de `fiches-entete.js`). Puis :
`python outils/fiches/assembler.py`, `python outils/fiches/serveur-fiches.py 8042`, ouvrir http://localhost:8042, charger
`outils/fiches/fiches-data.js` et `outils/fiches/generer-fiches.js` dans la page, et lancer `await genererFiches()`.

## Passage à Blockly 13.5.1 (20/12/2026)

`lib/blockly` : Blockly 13.5.1 (paquet npm `blockly@13.5.1`, version notée dans `lib/blockly/VERSION.txt`) à la
place de la 10.4.3 (toujours dans l'historique git). Adaptations :
- **champ couleur** : `field_colour` a quitté le cœur de Blockly en v11 ; il vient de `lib/blockly/field_colour.js`
  (`@blockly/field-colour` 13.5.1, chargé après les générateurs). `js/blocs.js` l'enregistre, puis le remplace par une
  sous-classe qui donne aux 70 couleurs de la palette des noms français (infobulles, lecteurs d'écran) ;
- **variables** : `workspace.getAllVariables()` n'existe plus → `workspace.getVariableMap().getAllVariables()`,
  `v.getName()` / `v.getType()` (`js/blocs.js` : `global` des fonctions d'événement ; `js/bandeau.js` : recherche) ;
- **classes CSS de la boîte à outils** renommées (`css/interface.css`, `js/bandeau.js`, `js/tuto.js`) :
  `blocklyToolboxDiv` → `blocklyToolbox`, `blocklyToolboxContents` → `blocklyToolboxCategoryGroup`, conteneur
  `blocklyToolboxCategory` → `blocklyToolboxCategoryContainer`, ligne `blocklyTreeRow` → `blocklyToolboxCategory`,
  `blocklyTreeLabel` → `blocklyToolboxCategoryLabel`, `blocklyTreeIcon(Open|Closed)` → `blocklyToolboxCategoryIcon(…)`,
  `blocklyTreeSelected` → `blocklyToolboxSelected`. Sans ce renommage, la recherche de blocs et le style des
  catégories disparaissaient sans message d'erreur.
- Inchangé et contrôlé : alias `Blockly.Python` / `Blockly.JavaScript` (toujours posés par les scripts compressés),
  `forBlock`, priorités d'opérateurs (valeurs identiques), rendu `thrasos`, thèmes, menus contextuels, sérialisation.

Vérifié le 20/12/2026 (navigateur intégré) : les 197 blocs produisent un Python, un code de simulation et des pilotes
**identiques** à ceux de la 10.4.3 (seules deux traductions de Blockly changent : `lists_split`, info-bulle de
`controls_for`) ; les 47 programmes des exercices (solutions et départs) se génèrent sans erreur ; 18 catégories
s'ouvrent ; palette de couleurs ; simulation (LED) ; clic droit et « Expliquer ce bloc » ; recherche ; vue montage,
alerte de conflit, câblage automatique et annulation ; validation automatique d'un exercice ; aucune erreur en console.
Non vérifié : navigation au clavier de la v13 combinée aux raccourcis de l'application, visites guidées pas à pas,
multi-éditeur, vue Réseau. **L'exécutable `dist/EasyBlocGalaxia_V0.9` contient encore la 10.4.3 : le reconstruire.**

## Vérifié (navigateur intégré, sans carte)

- V0.9 : les 76 blocs Grove de la boîte, assemblés en un seul programme, produisent un code Python et un code de
  simulation sans erreur ; simulation de l'afficheur (1234 et deux points), du LCD RGB, de l'OLED, de la barre, du MP3,
  d'un moteur et du servo S2 ; montage « Galaxia seule » avec 7 modules I2C (hubs sur Grove 1), barre sur Grove 2 ;
  conflit barre / MP3 sur Grove 2 réglé par « Câbler automatiquement » (MP3 sur P0/P1). Syntaxe Python non passée
  par `compile()` (relue) ; aucun essai sur une vraie carte.

- La page se charge sans erreur ; thèmes sombre et clair.
- Génération Python d'un programme utilisant tous les blocs Galaxia et les principaux blocs standard ;
  syntaxe validée par `compile()` de Python.
- Simulation : programme principal, boucle, bouton B (événement), touche N (événement), geste, réception
  radio simulée, broches, LED. Code du simulateur compilé sans erreur pour un programme varié.
- Le module `numbers` (absent de MicroPython) n'apparaît plus dans le code produit.
- V0.6 : bouton sur P7 relié à Grove 2, DHT11 sur P19 à Grove 1, LED sur P0 et servomoteur sur P2 par pinces
  (Galaxia seule) ou par la Grove Shield (P0/P14, P2/P16), les ports intégrés restant utilisés.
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

MQTT (bibliothèque `simple_mqtt` à copier sur la carte), sprites, robots (Maqueen, Codo), Kitronik ; version
anglaise.
Visuel de la carte (maquette A choisie le 28/11/2026) : dessin SVG original dans `index.html`, d'après la disposition de la
vraie carte (photo de face sur thingz.co) ; aucune photo ni logo du fabricant (droits d'auteur et marque). Écran 4:3
paysage ; définition réelle de l'écran non vérifiée.
