EasyBloc Galaxia - V0.9
=======================

Programmation par blocs de la carte Galaxia (Thingz), en MicroPython.

Démarrer
--------
Version installable (Windows, sans Python) :
1. Décompresser EasyBlocGalaxia_V0.9.zip (le dossier entier : l'exe ne
   fonctionne pas sans son sous-dossier _internal).
2. Double-cliquer sur EasyBlocGalaxia_V0.9.exe : EasyBloc s'ouvre dans une
   fenêtre Edge (sinon dans le navigateur par défaut, qui doit être Chrome ou
   Edge pour envoyer le programme sur la carte). Le serveur, invisible,
   s'arrête tout seul quelques secondes après la fermeture de la fenêtre.
   L'exe n'est pas signé : à la première ouverture, Windows SmartScreen peut
   demander « Informations complémentaires » puis « Exécuter quand même ».

Version source (avec Python 3) :
1. Double-cliquer sur lancer_projet.bat.
2. Le navigateur s'ouvre sur http://localhost:8031
   Utiliser Chrome ou Edge : le téléversement passe par Web Serial.

Utiliser
--------
- L'interface est celle d'EasyBloc micro:bit : menus Affichage, Fichier et Aide,
  boutons Console, Simulation et Code, recherche de blocs en haut des catégories.
- Glisser les blocs depuis les catégories. Un programme commence par
  « au démarrage » et/ou « répéter indéfiniment », ou par un bloc « quand ... ».
  Les blocs isolés sont grisés et ignorés.
- « Simuler » exécute le programme sur la carte dessinée : cliquer sur A, B
  et les touches jaunes, régler les capteurs avec les curseurs.
- Le bouton de rafraîchissement à côté de « Galaxia » (ou « Connecter » dans la
  console) relie la carte ; « Téléverser » envoie le programme dans le fichier
  code.py de la carte, puis la redémarre. La console affiche ce que la carte
  écrit ; « Interrompre » arrête le programme de la carte.
- Menu Fichier : ouvrir ou enregistrer le programme (.json), télécharger le
  code Python (.py). Le bouton appareil photo enregistre une image des blocs.
- Le programme en cours est gardé dans le navigateur d'une visite à l'autre.
- Vue montage : dès qu'un bloc de la catégorie Modules est posé, le simulateur
  montre la Galaxia enfichée dans une carte d'extension (menu au-dessus : Grove
  Shield v2.0, BitMaker V2, Motor:bit) avec les modules câblés sur leurs
  broches. « Agrandir » l'affiche par-dessus les blocs.
- La Galaxia a deux ports Grove au dos : Grove 1 (P19/P20) et Grove 2 (P7/P6).
  Un module sur ces broches s'y branche directement ; le choix « Galaxia seule »
  du montage se passe de carte d'extension (P0, P1, P2 par pinces crocodile).
- Clic droit sur un bloc > « Expliquer ce bloc » : fiche d'aide avec un
  programme d'exemple à essayer ou à ajouter à son programme.
- Catégorie Grove (reprise d'EasyBloc micro:bit, 75 blocs) : LED, barre de LED, ruban
  RGB, afficheur 4 chiffres, écrans LCD, LCD RGB et OLED, buzzer, lecteur MP3, relais,
  moteurs (DRV8830), 16 servos (PCA9685), ultrasons, joystick, potentiomètre, bouton
  poussoir, lumière, mouvement, gestes, couleur, horloge RTC, température et humidité
  (AHT20/DHT20, DHT11, DHT22), pression (BMP280), qualité de l'air (SGP30), CO2 (SCD30,
  SCD41). Les modules I2C se branchent sur le port Grove 1 (P19/P20, bus partagé) ;
  le lecteur MP3 et la barre de LED sur le port Grove 2 (P7/P6) ou par pinces.
- Catégorie Réseau (programme de technologie du cycle 4, circulation de
  l'information dans un réseau) : Wi-Fi, adresse IP fixe, masque, passerelle,
  adresse MAC, réseaux visibles, point d'accès, messages entre cartes par adresse
  IP, page web sur Internet, chiffrement de César. Le simulateur imite une box
  (192.168.1.1, avec Internet) et explique dans la console les messages perdus
  (adresse inconnue, hors du réseau, en double). Deux cartes : multi-éditeur.
- Simulation de réseau (bouton « Réseau » de la simulation, ou Fichier > Simulation
  de réseau), dans l'esprit de Filius : placer et relier des Galaxia, ordinateurs,
  commutateurs, routeurs et serveurs web ; régler adresses IP, masques,
  passerelles et tables de routage (mode Conception) ; envoyer un ping ou une
  requête web et suivre le paquet animé, étape par étape dans le journal (mode
  Simulation). Le réseau est enregistré avec le programme. Une Galaxia du plan
  peut être associée à une carte (réglage « Programme exécuté » : « Carte 1 »,
  « Carte 2 » du multi-éditeur) : les blocs Réseau de son programme passent
  alors par le plan (adresses, routeurs, serveur web).
- Fichier > Exercices pas à pas : 51 exercices en 9 niveaux (premiers pas, temps,
  boutons et gestes, décisions et variables, capteurs et radio, modules Grove,
  projets, réseaux, simulation de réseau), avec 3 indices, solution, validation automatique, étoiles et
  progression par élève (gardée dans le navigateur, exportable), et un mode
  évaluation (3 essais, chronomètre, note sur 20). Les exercices se modifient
  dans outils/exercices/generer-exercices.py, qui réécrit exercices.json.
- Console > Graphique : trace en courbes les nombres affichés (un par ligne, ou
  « temp:21 lum:40 » pour plusieurs courbes).
- Menu Aide : visites guidées (générale, console, transfert sur la carte), aide de
  la simulation de réseau, et
  tutoriel « Flasher MicroPython dans la carte » (outil en ligne de Thingz,
  play.thingz.co/firmware, Chrome ou Edge ; page aide/tuto-firmware.html).
- Bouton Radio (ou Fichier > Multi-éditeur radio) : deux éditeurs côte à côte
  dont les simulations s'envoient des messages radio sur le même canal.
- Enseignant : Ctrl+Alt+Maj+A fait apparaître le bouton « Options » (ordre,
  masquage, nom et couleur des catégories). Simple dissuasion, pas un mot de passe.
- Affichage > Météo : décor selon le temps local (position arrondie à 10 km,
  envoyée au service Open-Meteo, après accord).

Limites connues
---------------
- Testé sans carte : voir ETAT_DU_PROJET.md, partie « À vérifier ».
- Carte avec le micrologiciel MicroPython de Thingz uniquement (si la carte
  demande une mise à jour, la faire depuis play.thingz.co).
- Blocs V0.2 inspirés de la boîte à outils Galaxia de l'éditeur blocs : dessin à
  l'écran, servomoteurs, buzzer, ruban Neopixel, ultrasons, DHT11/22, modules
  simples (bouton, PIR, potentiomètre, relais...), Wi-Fi et page web.
- Non pris en charge : modules qui demandent un pilote à copier sur la carte
  (écrans LCD/OLED, capteurs de gaz, RFID, GPS, MQTT...).
