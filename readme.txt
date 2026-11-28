EasyBloc Galaxia - V0.2
=======================

Programmation par blocs de la carte Galaxia (Thingz), en MicroPython.

Démarrer
--------
1. Double-cliquer sur lancer_projet.bat (Python 3 doit être installé).
2. Le navigateur s'ouvre sur http://localhost:8031
   Utiliser Chrome ou Edge : le téléversement passe par Web Serial.

Utiliser
--------
- Glisser les blocs depuis les catégories. Un programme commence par
  « au démarrage » et/ou « répéter indéfiniment », ou par un bloc « quand ... ».
  Les blocs isolés sont grisés et ignorés.
- « Simuler » exécute le programme sur la carte dessinée : cliquer sur A, B
  et les touches jaunes, régler les capteurs avec les curseurs.
- « Connecter » puis « Téléverser » envoie le programme dans le fichier
  code.py de la carte, puis la redémarre. La console affiche ce que la carte
  écrit ; « Interrompre » arrête le programme de la carte.
- « Enregistrer » / « Ouvrir » : fichier .json du programme.
  « Exporter .py » : code Python seul.
- Le programme en cours est gardé dans le navigateur d'une visite à l'autre.

Limites connues
---------------
- Testé sans carte : voir ETAT_DU_PROJET.md, partie « À vérifier ».
- Carte avec le micrologiciel MicroPython de Thingz uniquement (si la carte
  demande une mise à jour, la faire depuis play.thingz.co).
- Blocs V0.2 inspirés de la boîte à outils Galaxia de Vittascience : dessin à
  l'écran, servomoteurs, buzzer, ruban Neopixel, ultrasons, DHT11/22, modules
  simples (bouton, PIR, potentiomètre, relais...), Wi-Fi et page web.
- Non pris en charge : modules qui demandent un pilote à copier sur la carte
  (écrans LCD/OLED, capteurs de gaz, RFID, GPS, MQTT...).
