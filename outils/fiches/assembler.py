"""Assemble outils/fiches/fiches-data.js (données des fiches d'aide) à partir de ses trois morceaux :
fiches-entete.js, fiches-standard.txt et fiches-grove.txt (fiches reprises d'EasyBloc micro:bit),
exemples-grove-microbit.json (exemples de l'aide micro:bit des blocs Grove) et fiches-galaxia.js.
Usage : python outils/fiches/assembler.py
"""
import os
ICI = os.path.dirname(os.path.abspath(__file__))
lire = lambda n: open(os.path.join(ICI, n), encoding='utf-8').read()
standard = lire('fiches-standard.txt').rstrip()
if not standard.endswith(','):
    standard += ','
grove = lire('fiches-grove.txt').rstrip()
if not grove.endswith(','):
    grove += ','
exemples = 'var EXEMPLES_GROVE_MB = ' + lire('exemples-grove-microbit.json') + ';\n'
contenu = exemples + lire('fiches-entete.js') + standard + '\n' + grove + '\n' + lire('fiches-galaxia.js')
open(os.path.join(ICI, 'fiches-data.js'), 'w', encoding='utf-8').write(contenu)
print('fiches-data.js assemblé')
