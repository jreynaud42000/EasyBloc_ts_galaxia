@echo off
TITLE EasyBloc Galaxia - serveur local
cd /d "%~dp0"
echo Lancement d'EasyBloc Galaxia sur http://localhost:8031
echo Fermer cette fenetre arrete le serveur.
python app.py
pause
