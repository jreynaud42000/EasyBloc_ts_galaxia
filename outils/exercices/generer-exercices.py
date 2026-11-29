"""Fabrique exercices.json (exercices pas à pas d'EasyBloc Galaxia) : consignes, indices, règles et solutions.
Les solutions sont écrites avec de petites aides (B, N, T, suite…) pour rester lisibles ; le moteur (js/exercices.js,
repris d'EasyBloc micro:bit) lit le JSON produit. Usage : python outils/exercices/generer-exercices.py
Une règle décrit un bloc à trouver : bloc, champ, dans (bloc racine), ancetre, contient, min, entrees, texte_sauf ;
plusieurs règles se combinent avec tous / ou (voir « aide_enseignant »).
"""
import json, os

ICI = os.path.dirname(os.path.abspath(__file__))
SORTIE = os.path.join(ICI, '..', '..', 'exercices.json')

def B(type_, champs=None, entrees=None, **extra):
    b = {'type': type_}
    if champs: b['fields'] = champs
    if entrees: b['inputs'] = entrees
    b.update(extra)
    return b
def V(b): return {'block': b}
def N(n): return V(B('math_number', {'NUM': n}))
def T(s): return V(B('text', {'TEXT': s}))
def suite(*bs):
    bs = [dict(b) for b in bs]
    for i in range(len(bs) - 2, -1, -1):
        bs[i]['next'] = {'block': bs[i + 1]}
    return {'block': bs[0]} if bs else None
def START(*bs): return B('g_au_demarrage', None, {'DO': suite(*bs)} if bs else None, x=30, y=30)
def LOOP(*bs): return B('g_toujours', None, {'DO': suite(*bs)} if bs else None, x=30, y=230)
def QUAND(type_, champs, *bs, y=430): return B(type_, champs, {'DO': suite(*bs)}, x=360, y=y)
def SOL(*racines): return {'blocks': list(racines)}
def LED(c): return B('g_led_couleur', {'COULEUR': c})
def ATT(s, unite='s'): return B('g_attendre', {'UNITE': unite}, {'TEMPS': N(s)})
def AFF(v): return B('g_afficher', None, {'VALUE': V(v)})
def SI(cond, alors, sinon=None):
    e = {'IF0': V(cond), 'DO0': suite(*alors)}
    b = B('controls_if', None, e)
    if sinon:
        b['extraState'] = {'hasElse': True}
        e['ELSE'] = suite(*sinon)
    return b
def CMP(op, a, b): return B('logic_compare', {'OP': op}, {'A': V(a), 'B': b})
def VAR(n): return B('variables_get', {'VAR': {'name': n}})
def DEF(n, v): return B('variables_set', {'VAR': {'name': n}}, {'VALUE': v})
def AJ(n, v): return B('math_change', {'VAR': {'name': n}}, {'DELTA': v})
def SON(f, d): return B('g_son_duree', None, {'FREQ': N(f), 'DUREE': N(d)})
AFFICHAGES = ['g_afficher', 'g_afficher_texte_valeur', 'g_ecran_texte_xy']

def ex(id_, titre, consigne, indices, regle, solution, points=1):
    assert len(indices) == 3, id_
    return {'id': id_, 'titre': titre, 'consigne': consigne, 'indices': indices, 'regle': regle, 'solution': solution,
            **({'points': points} if points != 1 else {})}

N1 = [
    ex('1.1', 'Une LED au démarrage', 'Allume la LED de la carte, dans la couleur de ton choix, dès que le programme démarre.',
       ['Les blocs de la LED sont rangés dans la catégorie « Affichage ».',
        'Il faut le bloc « allumer la LED en … », à glisser dans « au démarrage ».',
        'Pose « allumer la LED en … » dans « au démarrage », clique sur la pastille pour choisir la couleur. Lance la simulation.'],
       {'bloc': 'g_led_couleur', 'dans': ['g_au_demarrage']},
       SOL(START(LED('#00ff00')), LOOP())),
    ex('1.2', 'Bonjour !', "Écris « Bonjour » (ou ton prénom) sur l'écran de la carte au démarrage.",
       ["Les blocs qui écrivent sur l'écran sont dans « Affichage ».",
        "Le bloc « afficher … » écrit ce qu'on met dans son trou ; un texte se trouve dans la catégorie « Texte ».",
        "Dans « au démarrage », pose « afficher … » et mets-y un bloc texte \" \" dans lequel tu tapes Bonjour."],
       {'bloc': 'g_afficher', 'dans': ['g_au_demarrage'], 'contient': {'bloc': 'text'}, 'texte_sauf': ''},
       SOL(START(AFF(B('text', {'TEXT': 'Bonjour'}))), LOOP())),
    ex('1.3', 'Quelle température ?', "Affiche sur l'écran la température mesurée par la carte.",
       ['La carte a un capteur de température : cherche dans « Capteurs ».',
        "Le bloc « température (°C) » est rond : il se met dans le trou d'un bloc « afficher … ».",
        "Dans « au démarrage », pose « afficher … » et glisse « température (°C) » dans son trou."],
       {'bloc': AFFICHAGES, 'contient': {'bloc': 'g_temperature'}},
       SOL(START(AFF(B('g_temperature'))), LOOP())),
    ex('1.4', 'Ma couleur à moi', 'Allume la LED avec une couleur que tu composes toi-même : rouge, vert et bleu de 0 à 255.',
       ['Dans « Affichage », un bloc règle séparément le rouge, le vert et le bleu de la LED.',
        "C'est le bloc « allumer la LED rouge … vert … bleu … » : chaque valeur va de 0 (éteint) à 255 (à fond).",
        'Pose « allumer la LED rouge … vert … bleu … » dans « au démarrage » et essaie par exemple rouge 255, vert 0, bleu 200 (violet).'],
       {'bloc': 'g_led_rvb'},
       SOL(START(B('g_led_rvb', None, {'R': N(255), 'G': N(0), 'B': N(200)})), LOOP())),
    ex('1.5', 'Texte et valeur', "Affiche sur une même ligne un texte et la valeur de la lumière, par exemple « lumière : 120 ».",
       ["Dans « Affichage », un bloc affiche un texte suivi d'une valeur.",
        "C'est « afficher … … » : un texte dans le premier trou, une mesure dans le second ; la lumière est dans « Capteurs ».",
        "Pose « afficher … … », mets-y le texte « lumière : » puis le bloc « niveau de lumière »."],
       {'bloc': 'g_afficher_texte_valeur', 'contient': {'bloc': 'g_lumiere'}},
       SOL(START(B('g_afficher_texte_valeur', None, {'TEXTE': T('lumière : '), 'VALEUR': V(B('g_lumiere'))})), LOOP())),
]

N2 = [
    ex('2.1', 'Clignotant', 'Fais clignoter la LED sans fin : allumée une seconde, éteinte une seconde.',
       ["Ce qui doit se répéter sans fin va dans « répéter indéfiniment ».",
        "Il faut allumer, attendre, éteindre, attendre : le bloc « attendre … » est dans « Temps ».",
        "Dans « répéter indéfiniment » : « allumer la LED en … », « attendre 1 seconde », « éteindre la LED », « attendre 1 seconde »."],
       {'tous': [{'bloc': 'g_led_couleur', 'ancetre': 'g_toujours'}, {'bloc': 'g_led_eteindre', 'ancetre': 'g_toujours'},
                 {'bloc': 'g_attendre', 'ancetre': 'g_toujours', 'min': 2}]},
       SOL(START(), LOOP(LED('#ff0000'), ATT(1), B('g_led_eteindre'), ATT(1)))),
    ex('2.2', 'Feu tricolore', 'Fais un feu tricolore avec la LED : vert, puis orange, puis rouge, en boucle, avec une attente entre chaque couleur.',
       ['Trois couleurs, trois attentes, le tout dans « répéter indéfiniment ».',
        "Pose trois blocs « allumer la LED en … », chacun suivi d'un « attendre … ».",
        'Vert puis attendre 3 s, orange puis attendre 1 s, rouge puis attendre 3 s, dans « répéter indéfiniment ».'],
       {'tous': [{'bloc': 'g_led_couleur', 'ancetre': 'g_toujours', 'min': 3}, {'bloc': 'g_attendre', 'ancetre': 'g_toujours', 'min': 3}]},
       SOL(START(), LOOP(LED('#00ff00'), ATT(3), LED('#ff9900'), ATT(1), LED('#ff0000'), ATT(3)))),
    ex('2.3', 'Compter jusqu\'à 10', "Affiche les nombres de 1 à 10 sur l'écran, un par demi-seconde.",
       ['Une boucle qui compte se trouve dans « Boucles ».',
        "Le bloc « compter avec i de 1 à 10 par 1 » répète son contenu ; la variable i vaut 1, puis 2… (catégorie « Variables »).",
        "Dans « au démarrage » : « compter avec i de 1 à 10 », et dedans « afficher i » puis « attendre 500 ms »."],
       {'bloc': ['controls_for', 'controls_repeat_ext', 'controls_whileUntil'], 'contient': {'bloc': AFFICHAGES}},
       SOL(START(B('controls_for', {'VAR': {'name': 'i'}}, {'FROM': N(1), 'TO': N(10), 'BY': N(1),
                   'DO': suite(AFF(VAR('i')), ATT(500, 'ms'))})), LOOP())),
    ex('2.4', 'Chronomètre', "Affiche sans arrêt le temps écoulé depuis le début du programme, en secondes.",
       ['La carte a un chronomètre : regarde dans « Temps ».',
        "« temps du chronomètre » donne le temps écoulé ; il faut l'afficher encore et encore.",
        "Dans « répéter indéfiniment » : « afficher temps du chronomètre en secondes » puis « attendre 1 seconde »."],
       {'bloc': AFFICHAGES, 'ancetre': 'g_toujours', 'contient': {'bloc': 'g_chrono_lire'}},
       SOL(START(B('g_chrono_demarrer')), LOOP(AFF(B('g_chrono_lire', {'UNITE': 's'})), ATT(1)))),
    ex('2.5', 'Sirène', 'Fais une sirène : deux sons, un aigu et un grave, joués l\'un après l\'autre sans fin.',
       ['Les sons sont dans la catégorie « Son ».',
        "Le bloc « jouer … Hz pendant … ms » joue une note : plus le nombre de Hz est grand, plus le son est aigu.",
        "Dans « répéter indéfiniment » : « jouer 880 Hz pendant 300 ms » puis « jouer 440 Hz pendant 300 ms »."],
       {'bloc': 'g_son_duree', 'ancetre': 'g_toujours', 'min': 2},
       SOL(START(), LOOP(SON(880, 300), SON(440, 300)))),
]

N3 = [
    ex('3.1', 'Bouton A', 'Quand on appuie sur le bouton A, la LED s\'allume (en bleu, par exemple).',
       ['Les boutons sont dans la catégorie « Boutons et touches ».',
        "Le bloc « quand le bouton A est appuyé » exécute ce qu'il contient à chaque appui.",
        "Pose « quand le bouton A est appuyé » et mets dedans « allumer la LED en … » (bleu). Dans la simulation, clique sur le bouton A."],
       {'bloc': 'g_quand_bouton', 'champ': {'BOUTON': 'a'}, 'contient': {'bloc': ['g_led_couleur', 'g_led_rvb']}},
       SOL(START(), LOOP(), QUAND('g_quand_bouton', {'BOUTON': 'a'}, LED('#0000ff')))),
    ex('3.2', 'Allumer et éteindre', 'Le bouton A allume la LED, le bouton B l\'éteint.',
       ['Il faut deux blocs « quand le bouton … est appuyé » : un pour A, un pour B.',
        "Dans le deuxième, choisis B dans la liste ; « éteindre la LED » est dans « Affichage ».",
        "« quand le bouton A » → « allumer la LED en … » ; « quand le bouton B » → « éteindre la LED »."],
       {'tous': [{'bloc': 'g_quand_bouton', 'champ': {'BOUTON': 'a'}, 'contient': {'bloc': ['g_led_couleur', 'g_led_rvb']}},
                 {'bloc': 'g_quand_bouton', 'champ': {'BOUTON': 'b'}, 'contient': {'bloc': 'g_led_eteindre'}}]},
       SOL(START(), LOOP(), QUAND('g_quand_bouton', {'BOUTON': 'a'}, LED('#ffffff')),
           QUAND('g_quand_bouton', {'BOUTON': 'b'}, B('g_led_eteindre'), y=560))),
    ex('3.3', 'Secoue-moi !', 'Quand on secoue la carte, affiche un message de ton choix.',
       ['Les gestes de la carte sont dans « Capteurs ».',
        "« quand la carte est secouée » déclenche ce qu'il contient quand on secoue la carte.",
        "Pose « quand la carte est secouée » et mets dedans « afficher … » avec un texte. Dans la simulation, utilise le geste « secouer »."],
       {'bloc': 'g_quand_geste', 'champ': {'GESTE': 'shake'}, 'contient': {'bloc': AFFICHAGES}},
       SOL(START(), LOOP(), QUAND('g_quand_geste', {'GESTE': 'shake'}, AFF(B('text', {'TEXT': 'Ouh la la !'}))))),
    ex('3.4', 'Touche musicale', 'Quand on touche la touche haut (N), la carte joue une note.',
       ['Les touches tactiles N, S, E, W sont dans « Boutons et touches ».',
        "« quand la touche haut (N) est touchée » réagit au doigt posé sur la touche N.",
        "Pose « quand la touche haut (N) est touchée » et mets dedans « jouer 523 Hz pendant 200 ms » (catégorie « Son »)."],
       {'bloc': 'g_quand_touche', 'champ': {'TOUCHE': 'n'}, 'contient': {'bloc': ['g_son_duree', 'g_son']}},
       SOL(START(), LOOP(), QUAND('g_quand_touche', {'TOUCHE': 'n'}, SON(523, 200)))),
    ex('3.5', "Compteur d'appuis", "Affiche en permanence le nombre d'appuis sur le bouton A.",
       ["Dans « Boutons et touches », un bloc rond compte les appuis.",
        "« nombre d'appuis sur le bouton A » se met dans un bloc « afficher … », à répéter sans fin.",
        "Dans « répéter indéfiniment » : « afficher nombre d'appuis sur le bouton A » puis « attendre 200 ms »."],
       {'bloc': AFFICHAGES, 'contient': {'bloc': 'g_nb_appuis'}},
       SOL(START(), LOOP(AFF(B('g_nb_appuis', {'BOUTON': 'a'})), ATT(200, 'ms')))),
    ex('3.6', 'Tant que j\'appuie', 'La LED est verte tant que le bouton B est enfoncé, éteinte sinon.',
       ['Il faut tester le bouton sans arrêt : « si … sinon » (catégorie « Logique ») dans « répéter indéfiniment ».',
        "Le bloc hexagonal « bouton B est appuyé » (« Boutons et touches ») est vrai pendant l'appui.",
        "Dans « répéter indéfiniment » : « si bouton B est appuyé alors allumer la LED en vert sinon éteindre la LED »."],
       {'bloc': 'controls_if', 'ancetre': 'g_toujours', 'contient': [{'bloc': 'g_bouton_est'}, {'bloc': 'g_led_eteindre'}]},
       SOL(START(), LOOP(SI(B('g_bouton_est', {'BOUTON': 'b', 'ETAT': 'is_'}), [LED('#00ff00')], [B('g_led_eteindre')])))),
]

N4 = [
    ex('4.1', 'Mon compteur', 'Avec une variable « score » : le bouton A ajoute 1 au score, puis l\'affiche.',
       ['Crée une variable « score » dans la catégorie « Variables ».',
        "« ajouter 1 à score » augmente la variable ; mets ce bloc dans « quand le bouton A est appuyé ».",
        "« au démarrage » : « mettre score à 0 ». « quand le bouton A » : « ajouter 1 à score » puis « afficher score »."],
       {'bloc': 'g_quand_bouton', 'contient': [{'bloc': 'math_change'}, {'bloc': AFFICHAGES}]},
       SOL(START(DEF('score', N(0))), LOOP(),
           QUAND('g_quand_bouton', {'BOUTON': 'a'}, AJ('score', N(1)), AFF(VAR('score'))))),
    ex('4.2', 'Thermostat', 'Si la température dépasse 25 °C, la LED est rouge ; sinon, elle est bleue.',
       ['Il faut comparer la température à 25, sans arrêt : « si … sinon » dans « répéter indéfiniment ».',
        "Le bloc de comparaison « … > … » est dans « Logique » ; la température dans « Capteurs ».",
        "« si température (°C) > 25 alors LED rouge sinon LED bleue ». Teste en bougeant le curseur Température du simulateur."],
       {'bloc': 'controls_if', 'contient': [{'bloc': 'logic_compare', 'contient': {'bloc': 'g_temperature'}}, {'bloc': ['g_led_couleur', 'g_led_rvb'], 'min': 1}]},
       SOL(START(), LOOP(SI(CMP('GT', B('g_temperature'), N(25)), [LED('#ff0000')], [LED('#0000ff')]), ATT(1)))),
    ex('4.3', 'Lancer de dé', 'Quand on secoue la carte, affiche un nombre au hasard entre 1 et 6.',
       ['Le hasard est dans la catégorie « Maths ».',
        "« entier aléatoire entre 1 et 6 » donne un nombre différent à chaque fois.",
        "« quand la carte est secouée » → « afficher entier aléatoire entre 1 et 6 »."],
       {'bloc': 'g_quand_geste', 'contient': {'bloc': AFFICHAGES, 'contient': {'bloc': 'math_random_int'}}},
       SOL(START(), LOOP(), QUAND('g_quand_geste', {'GESTE': 'shake'},
           AFF(B('math_random_int', None, {'FROM': N(1), 'TO': N(6)}))))),
    ex('4.4', 'Veilleuse', 'Plus il fait sombre, plus la LED brille : convertis la lumière (0 à 255) en luminosité inversée (255 à 0).',
       ['La lumière se mesure dans « Capteurs » ; la LED se règle avec « allumer la LED rouge … vert … bleu … ».',
        "Le bloc « convertir … de … – … vers … – … » (catégorie « Maths ») passe d'une échelle à une autre.",
        "Dans « répéter indéfiniment » : « mettre l à convertir niveau de lumière de 0 – 255 vers 255 – 0 », puis « allumer la LED rouge l vert l bleu l »."],
       {'tous': [{'bloc': 'g_led_rvb', 'ancetre': 'g_toujours'}, {'bloc': 'g_map', 'contient': {'bloc': 'g_lumiere'}}]},
       SOL(START(), LOOP(DEF('l', V(B('g_map', None, {'VALEUR': V(B('g_lumiere')), 'A': N(0), 'B': N(255), 'C': N(255), 'D': N(0)}))),
                         B('g_led_rvb', None, {'R': V(VAR('l')), 'G': V(VAR('l')), 'B': V(VAR('l'))}), ATT(100, 'ms')))),
    ex('4.5', 'Ma première fonction', 'Crée une fonction « alerte » qui fait clignoter la LED en rouge, et appelle-la quand on appuie sur A.',
       ['Les fonctions sont dans la catégorie « Fonctions ».',
        "Le bloc « pour faire quelque chose » se renomme : appelle-le alerte et mets dedans le clignotement.",
        "Fonction « alerte » : LED rouge, attendre 200 ms, éteindre, attendre 200 ms. Puis « quand le bouton A » → « alerte »."],
       {'tous': [{'bloc': 'procedures_defnoreturn', 'contient': {'bloc': ['g_led_couleur', 'g_led_rvb']}},
                 {'bloc': 'procedures_callnoreturn', 'ancetre': 'g_quand_bouton'}]},
       SOL(START(), LOOP(),
           B('procedures_defnoreturn', {'NAME': 'alerte'}, {'STACK': suite(LED('#ff0000'), ATT(200, 'ms'), B('g_led_eteindre'), ATT(200, 'ms'))}, x=360, y=30),
           QUAND('g_quand_bouton', {'BOUTON': 'a'}, B('procedures_callnoreturn', extraState={'name': 'alerte'})))),
]

N5 = [
    ex('5.1', 'Courbe de température', "Trace la température sur l'écran en mode graphique, un point par seconde.",
       ["L'écran a un mode graphique : « mettre l'écran en mode … » dans « Affichage ».",
        "Choisis le mode graphique au démarrage, puis ajoute un point à chaque tour de boucle.",
        "« au démarrage » : mode graphique. « répéter indéfiniment » : « ajouter le point température (°C) au graphique », « attendre 1 seconde »."],
       {'tous': [{'bloc': 'g_mode_ecran', 'champ': {'MODE': 'plot'}}, {'bloc': 'g_graph_point', 'contient': {'bloc': 'g_temperature'}}]},
       SOL(START(B('g_mode_ecran', {'MODE': 'plot'})), LOOP(B('g_graph_point', None, {'VALUE': V(B('g_temperature'))}), ATT(1)))),
    ex('5.2', 'Boussole', 'Affiche sans arrêt le cap de la boussole, en degrés.',
       ['La boussole est dans « Capteurs ».',
        "« cap de la boussole (°) » vaut 0 vers le nord, 90 vers l'est…",
        "Dans « répéter indéfiniment » : « afficher cap de la boussole » puis « attendre 500 ms »."],
       {'bloc': AFFICHAGES, 'contient': {'bloc': 'g_cap'}},
       SOL(START(), LOOP(AFF(B('g_cap')), ATT(500, 'ms')))),
    ex('5.3', 'Niveau à bulle', "Affiche l'inclinaison de la carte ; la LED est verte quand elle est presque à plat (entre -5 et 5°).",
       ["L'inclinaison est dans « Capteurs » ; « et » (catégorie « Logique ») combine deux conditions.",
        "Il faut « si inclinaison > -5 et inclinaison < 5 alors LED verte sinon LED éteinte ».",
        "Dans « répéter indéfiniment » : afficher l'inclinaison, puis le « si … sinon » avec le bloc « et » et deux comparaisons."],
       {'tous': [{'bloc': 'controls_if', 'contient': {'bloc': 'g_inclinaison'}}, {'bloc': 'logic_operation'}]},
       SOL(START(), LOOP(AFF(B('g_inclinaison', {'AXE': 'pitch'})),
           SI(B('logic_operation', {'OP': 'AND'}, {'A': V(CMP('GT', B('g_inclinaison', {'AXE': 'pitch'}), N(-5))),
                                                 'B': V(CMP('LT', B('g_inclinaison', {'AXE': 'pitch'}), N(5)))}),
              [LED('#00ff00')], [B('g_led_eteindre')]), ATT(200, 'ms')))),
    ex('5.4', 'Alarme de lumière', 'Si quelqu\'un allume la lumière (niveau supérieur à 150), la carte sonne.',
       ['On compare le niveau de lumière à 150, sans arrêt.',
        "« si niveau de lumière > 150 alors jouer … Hz » ; le son est dans « Son ».",
        "Dans « répéter indéfiniment » : « si niveau de lumière > 150 alors jouer 1000 Hz pendant 200 ms ». Teste avec le curseur Lumière."],
       {'bloc': 'controls_if', 'contient': [{'bloc': 'g_lumiere'}, {'bloc': ['g_son_duree', 'g_son']}]},
       SOL(START(), LOOP(SI(CMP('GT', B('g_lumiere'), N(150)), [SON(1000, 200)])))),
    ex('5.5', 'Messagerie radio', 'Le bouton A envoie « coucou » par radio ; un message reçu s\'affiche sur l\'écran.',
       ['La radio a sa catégorie « Radio ». Ouvre le multi-éditeur (menu Fichier) pour essayer avec deux cartes.',
        "« envoyer par radio … » envoie ; « quand un message radio est reçu » réagit, et « message radio reçu » contient le texte.",
        "« quand le bouton A » → « envoyer par radio \"coucou\" ». « quand un message radio est reçu » → « afficher message radio reçu »."],
       {'tous': [{'bloc': 'g_radio_envoyer', 'ancetre': 'g_quand_bouton'},
                 {'bloc': 'g_radio_recu', 'contient': {'bloc': AFFICHAGES, 'contient': {'bloc': 'g_radio_message'}}}]},
       SOL(START(B('g_radio_canal', None, {'CANAL': N(1)})), LOOP(),
           QUAND('g_quand_bouton', {'BOUTON': 'a'}, B('g_radio_envoyer', None, {'VALUE': T('coucou')})),
           QUAND('g_radio_recu', None, AFF(B('g_radio_message')), y=560))),
]

NIV_GROVE = [
    ex('6.1', 'LED Grove', 'Branche une LED Grove sur le port Grove 2 (P7) et fais-la clignoter.',
       ['Les modules Grove sont dans la catégorie « Grove », sous-menu « LED ».',
        "« allumer la LED sur P… » allume ou éteint ; choisis P7, la broche du port Grove 2.",
        "Dans « répéter indéfiniment » : LED sur P7 allumée, attendre 1 s, LED sur P7 éteinte, attendre 1 s. Ouvre le montage pour voir le branchement."],
       {'bloc': 'grove_led_etat', 'ancetre': 'g_toujours', 'min': 2},
       SOL(START(), LOOP(B('grove_led_etat', {'ETAT': '1', 'BROCHE': 'pin7'}), ATT(1),
                         B('grove_led_etat', {'ETAT': '0', 'BROCHE': 'pin7'}), ATT(1)))),
    ex('6.2', 'Bouton poussoir', 'La LED de la carte s\'allume en rose tant que le bouton poussoir Grove est enfoncé.',
       ['Le bouton poussoir Grove a son sous-menu dans « Grove ».',
        "« le bouton poussoir sur P… est appuyé » est vrai pendant l'appui : il va dans un « si … sinon ».",
        "Dans « répéter indéfiniment » : « si le bouton poussoir sur P7 est appuyé alors LED rose sinon éteindre la LED »."],
       {'bloc': 'controls_if', 'contient': {'bloc': 'grove_bouton_appuye'}},
       SOL(START(), LOOP(SI(B('grove_bouton_appuye', {'BROCHE': 'pin7'}), [LED('#ff0066')], [B('g_led_eteindre')])))),
    ex('6.3', 'Télémètre', 'Affiche la distance mesurée par le capteur à ultrasons Grove, en centimètres.',
       ['Sous-menu « Ultrason » de la catégorie « Grove ».',
        "« distance (cm) » est un bloc rond : mets-le dans « afficher … ».",
        "Dans « répéter indéfiniment » : « afficher distance (cm) sur P7 » puis « attendre 500 ms ». Règle la distance avec le curseur du simulateur."],
       {'bloc': AFFICHAGES, 'contient': {'bloc': ['grove_ultrason_cm', 'g_ultrason']}},
       SOL(START(), LOOP(AFF(B('grove_ultrason_cm', {'BROCHE': 'pin7'})), ATT(500, 'ms')))),
    ex('6.4', 'Ruban arc-en-ciel', 'Avec un ruban de LED Grove, allume tout le ruban en rouge, puis en vert, puis en bleu, en boucle.',
       ['Sous-menu « LED » de « Grove », partie « Ruban RGB ».',
        "Commence par « définir le ruban … » au démarrage, puis « allumer le ruban en … » dans la boucle.",
        "« au démarrage » : définir le ruban sur P7. « répéter indéfiniment » : ruban rouge, attendre, ruban vert, attendre, ruban bleu, attendre."],
       {'tous': [{'bloc': 'grove_ruban_definir'}, {'bloc': 'grove_ruban_couleur', 'ancetre': 'g_toujours', 'min': 3}]},
       SOL(START(B('grove_ruban_definir', {'BROCHE': 'pin7', 'NB': '30'})),
           LOOP(B('grove_ruban_couleur', {'COULEUR': '0xFF0000'}), ATT(1), B('grove_ruban_couleur', {'COULEUR': '0x00FF00'}), ATT(1),
                B('grove_ruban_couleur', {'COULEUR': '0x0000FF'}), ATT(1)))),
    ex('6.5', 'Servo piloté', "Le potentiomètre Grove commande l'angle d'un servomoteur (0 à 180°).",
       ['Le potentiomètre est dans « Grove » ; le servomoteur dans « Modules ».',
        "Le potentiomètre peut donner un angle : choisis l'unité « angle » ; « convertir » (Maths) ramène 0–300° à 0–180°.",
        "Dans « répéter indéfiniment » : « servomoteur sur P1 angle convertir (potentiomètre sur P0 en angle) de 0–300 vers 0–180 »."],
       {'bloc': 'g_servo', 'contient': {'bloc': ['grove_potentiometre', 'g_module_analogique']}},
       SOL(START(), LOOP(B('g_servo', {'BROCHE': 'P1'}, {'ANGLE': V(B('g_map', None, {
           'VALEUR': V(B('grove_potentiometre', {'BROCHE': 'pin0', 'UNITE': 'angle'})), 'A': N(0), 'B': N(300), 'C': N(0), 'D': N(180)}))}),
           ATT(100, 'ms')))),
    ex('6.6', 'Alarme anti-intrus', 'Si le détecteur de mouvement Grove voit quelqu\'un, le buzzer Grove sonne.',
       ['Le détecteur de mouvement et le buzzer ont chacun leur sous-menu dans « Grove ».',
        "« mouvement détecté sur P… » est vrai quand quelqu'un bouge : mets-le dans un « si ».",
        "Dans « répéter indéfiniment » : « si mouvement détecté sur P7 alors bip du buzzer sur P0 pendant 500 ms ». Dans le montage, clique sur le détecteur."],
       {'bloc': 'controls_if', 'contient': [{'bloc': 'grove_pir'}, {'bloc': ['grove_buzzer_bip', 'grove_buzzer_etat']}]},
       SOL(START(), LOOP(SI(B('grove_pir', {'BROCHE': 'pin7'}), [B('grove_buzzer_bip', {'BROCHE': 'pin0'}, {'DUREE': N(500)})])))),
    ex('6.7', 'Écran LCD', "Écris la température sur un écran LCD Grove (port Grove 1, I2C).",
       ['Sous-menu « Affichage » de « Grove », partie « Écran LCD 16x2 ».',
        "« écrire … sur le LCD en colonne … ligne … » accepte aussi un nombre : mets-y la température.",
        "« au démarrage » : initialiser le LCD. « répéter indéfiniment » : écrire « température (°C) » en colonne 0 ligne 0, attendre 1 s."],
       {'bloc': ['grove_lcd_texte', 'grove_lcdrgb_texte', 'grove_oled_texte'], 'contient': {'bloc': 'g_temperature'}},
       SOL(START(B('grove_lcd_init')), LOOP(B('grove_lcd_texte', None, {'TEXTE': V(B('g_temperature')), 'X': N(0), 'Y': N(0)}), ATT(1)))),
    ex('6.8', 'Afficheur de score', "Le bouton A augmente un score affiché sur l'afficheur Grove à 4 chiffres.",
       ['Sous-menu « Affichage » de « Grove », partie « Afficheur 4 digits » ; le score est une variable.',
        "« afficher le nombre … » montre une valeur sur les 4 chiffres ; « ajouter 1 à score » est dans « Variables ».",
        "« au démarrage » : score à 0, afficher le nombre score. « quand le bouton A » : ajouter 1 à score, afficher le nombre score."],
       {'bloc': 'grove_4d_nombre', 'ancetre': 'g_quand_bouton', 'contient': {'bloc': 'variables_get'}},
       SOL(START(DEF('score', N(0)), B('grove_4d_nombre', None, {'VALEUR': V(VAR('score'))})), LOOP(),
           QUAND('g_quand_bouton', {'BOUTON': 'a'}, AJ('score', N(1)), B('grove_4d_nombre', None, {'VALEUR': V(VAR('score'))})))),
]

N7 = [
    ex('7.1', 'Station météo', "Affiche toutes les deux secondes la température et l'humidité d'un capteur Grove sur un écran LCD.",
       ['Capteur de température et d\'humidité : sous-menu « Environnement » de « Grove » ; écran LCD : sous-menu « Affichage ».',
        "Ligne 0 du LCD pour la température, ligne 1 pour l'humidité ; « mesure … » choisit la grandeur.",
        "Au démarrage : initialiser le capteur et le LCD. En boucle : effacer, écrire la température ligne 0, l'humidité ligne 1, attendre 2 s."],
       {'tous': [{'bloc': ['grove_lcd_texte', 'grove_lcdrgb_texte', 'grove_oled_texte'], 'contient': {'bloc': ['grove_th_mesure', 'grove_dht11_mesure', 'grove_dht22_mesure', 'g_dht']}, 'min': 2}]},
       SOL(START(B('grove_th_init'), B('grove_lcd_init')),
           LOOP(B('grove_lcd_effacer'),
                B('grove_lcd_texte', None, {'TEXTE': V(B('grove_th_mesure', {'GRANDEUR': 'c'})), 'X': N(0), 'Y': N(0)}),
                B('grove_lcd_texte', None, {'TEXTE': V(B('grove_th_mesure', {'GRANDEUR': 'h'})), 'X': N(0), 'Y': N(1)}), ATT(2))), points=2),
    ex('7.2', 'Radar de recul', 'Plus un obstacle est proche du capteur à ultrasons, plus la LED est rouge ; en dessous de 10 cm, la carte sonne.',
       ['Combine le capteur à ultrasons Grove, la LED de la carte et le son.',
        "« si distance < 10 alors son » ; pour la couleur, « convertir distance de 0–100 vers 255–0 » dans le rouge de la LED.",
        "Dans la boucle : mettre d dans une variable, LED rouge = convertir d de 0–100 vers 255–0, puis « si d < 10 alors jouer 1000 Hz pendant 100 ms »."],
       {'tous': [{'bloc': 'controls_if', 'contient': [{'bloc': 'logic_compare'}, {'bloc': ['g_son_duree', 'g_son', 'grove_buzzer_bip', 'grove_buzzer_etat']}]},
                 {'bloc': ['grove_ultrason_cm', 'g_ultrason']}, {'bloc': ['g_led_rvb', 'g_led_couleur', 'g_led_composante']}]},
       SOL(START(), LOOP(DEF('d', V(B('grove_ultrason_cm', {'BROCHE': 'pin7'}))),
                         B('g_led_rvb', None, {'R': V(B('g_map', None, {'VALEUR': V(VAR('d')), 'A': N(0), 'B': N(100), 'C': N(255), 'D': N(0)})),
                                                'G': N(0), 'B': N(0)}),
                         SI(CMP('LT', VAR('d'), N(10)), [SON(1000, 100)]), ATT(100, 'ms'))), points=2),
    ex('7.3', 'Jeu de réflexes', "La LED s'allume après une attente au hasard ; appuie vite sur A : ton temps de réaction s'affiche en millisecondes.",
       ['Il faut : une attente au hasard, le chronomètre remis à zéro, puis attendre l\'appui sur A.',
        "« attendre jusqu'à bouton A est appuyé » (« Temps ») bloque le programme jusqu'à l'appui ; ensuite, lis le chronomètre en ms.",
        "Au démarrage : attendre (entier aléatoire 1000–4000) ms, LED verte, remettre le chronomètre à zéro, attendre jusqu'à bouton A, afficher le temps en ms."],
       {'tous': [{'bloc': 'g_chrono_demarrer'}, {'bloc': 'g_attendre_jusqua'}, {'bloc': AFFICHAGES, 'contient': {'bloc': 'g_chrono_lire'}}]},
       SOL(START(B('g_attendre', {'UNITE': 'ms'}, {'TEMPS': V(B('math_random_int', None, {'FROM': N(1000), 'TO': N(4000)}))}),
                 LED('#00ff00'), B('g_chrono_demarrer'),
                 B('g_attendre_jusqua', None, {'COND': V(B('g_bouton_est', {'BOUTON': 'a', 'ETAT': 'is_'}))}),
                 B('g_afficher_texte_valeur', None, {'TEXTE': T('réaction (ms) : '), 'VALEUR': V(B('g_chrono_lire', {'UNITE': 'ms'}))})),
           LOOP()), points=2),
    ex('7.4', 'Sondage radio', 'Chaque carte vote : A envoie « oui », B envoie « non » ; à la réception, la LED devient verte pour oui, rouge pour non.',
       ['Deux boutons qui envoient, une réception qui décide : catégories « Radio » et « Logique ».',
        "Dans « quand un message radio est reçu », compare « message radio reçu » au texte \"oui\" avec « = ».",
        "A → envoyer \"oui\" ; B → envoyer \"non\" ; réception → « si message radio reçu = \"oui\" alors LED verte sinon LED rouge ». Essaie dans le multi-éditeur."],
       {'tous': [{'bloc': 'g_radio_envoyer', 'ancetre': 'g_quand_bouton', 'min': 2},
                 {'bloc': 'controls_if', 'ancetre': 'g_radio_recu', 'contient': {'bloc': 'g_radio_message'}}]},
       SOL(START(), LOOP(),
           QUAND('g_quand_bouton', {'BOUTON': 'a'}, B('g_radio_envoyer', None, {'VALUE': T('oui')})),
           QUAND('g_quand_bouton', {'BOUTON': 'b'}, B('g_radio_envoyer', None, {'VALUE': T('non')}), y=530),
           QUAND('g_radio_recu', None, SI(CMP('EQ', B('g_radio_message'), T('oui')), [LED('#00ff00')], [LED('#ff0000')]), y=630)),
       points=2),
]

# Niveau Réseaux : programme de technologie cycle 4 (projet de juin 2025), « La circulation de l'information dans un
# réseau informatique ». Réseau simulé : box 192.168.1.1, réseau 192.168.1.0, masque 255.255.255.0 (js/reseau.js).
IP_LIBRE = r'^192\.168\.1\.([2-9]|[1-9]\d|1\d\d|2[0-4]\d|25[0-4])$'   # adresse d'hôte du réseau 192.168.1.0, hors box
def WIFI(): return B('g_wifi_connecter', None, {'SSID': T('Labo-Techno'), 'MDP': T('mot de passe')})
def IPFIXE(ip, gw='192.168.1.1'): return B('g_wifi_ip_fixe', None, {'IP': T(ip), 'MASQUE': T('255.255.255.0'), 'PASSERELLE': T(gw)})
def ENVOI(msg, ip): return B('g_reseau_envoyer', None, {'VALUE': msg, 'IP': T(ip)})
def CESAR(mode, v, cle=3): return B('g_chiffrer', {'MODE': mode}, {'TEXTE': V(v), 'CLE': N(cle)})

N8 = [
    ex('8.1', 'Ma carte sur le réseau', "Connecte la carte au Wi-Fi « Labo-Techno » et affiche l'adresse IP qu'elle a reçue.",
       ['Les blocs du Wi-Fi sont dans la catégorie « Réseau ».',
        "« se connecter au Wi-Fi … » relie la carte à la box ; « adresse IP de la carte » donne son adresse sur le réseau local.",
        "Dans « au démarrage » : « se connecter au Wi-Fi \"Labo-Techno\" », puis « afficher adresse IP de la carte ». Lis aussi la console de la simulation."],
       {'tous': [{'bloc': 'g_wifi_connecter', 'dans': ['g_au_demarrage']}, {'bloc': AFFICHAGES, 'contient': {'bloc': 'g_wifi_ip'}}]},
       SOL(START(WIFI(), AFF(B('g_wifi_ip'))), LOOP())),
    ex('8.2', 'Une adresse fixe', "Donne à la carte une adresse IP fixe libre du réseau 192.168.1.0 (masque 255.255.255.0, passerelle 192.168.1.1), puis connecte-la.",
       ["Sur ce réseau, les adresses vont de 192.168.1.1 à 192.168.1.254 ; la box a déjà la 192.168.1.1.",
        "Le bloc « fixer l'adresse IP … masque … passerelle … » se place AVANT « se connecter au Wi-Fi ».",
        "Au démarrage : « fixer l'adresse IP \"192.168.1.20\" masque \"255.255.255.0\" passerelle \"192.168.1.1\" », puis « se connecter au Wi-Fi »."],
       {'tous': [{'bloc': 'g_wifi_ip_fixe', 'textes': {'IP': IP_LIBRE, 'MASQUE': r'^255\.255\.255\.0$', 'PASSERELLE': r'^192\.168\.1\.1$'}},
                 {'bloc': 'g_wifi_connecter'}]},
       SOL(START(IPFIXE('192.168.1.20'), WIFI(), AFF(B('g_wifi_ip'))), LOOP())),
    ex('8.3', 'Message à une autre carte', "Quand on appuie sur A, envoie « bonjour » à la carte 192.168.1.20 ; tout message reçu s'affiche avec l'adresse de son expéditeur.",
       ["Ouvre le multi-éditeur (menu Fichier) : deux cartes simulées sur le même Wi-Fi. Donne l'adresse 192.168.1.20 à l'une d'elles.",
        "« envoyer … à l'adresse IP … » part vers une seule carte ; « quand un message réseau est reçu » réagit à l'arrivée.",
        "« quand le bouton A » → « envoyer \"bonjour\" à l'adresse IP \"192.168.1.20\" ». « quand un message réseau est reçu » → « afficher adresse IP de l'expéditeur, message réseau reçu »."],
       {'tous': [{'bloc': 'g_reseau_envoyer', 'ancetre': 'g_quand_bouton'},
                 {'bloc': 'g_reseau_recu', 'contient': {'bloc': AFFICHAGES, 'contient': {'bloc': 'g_reseau_message'}}}]},
       SOL(START(WIFI()), LOOP(),
           QUAND('g_quand_bouton', {'BOUTON': 'a'}, ENVOI(T('bonjour'), '192.168.1.20')),
           QUAND('g_reseau_recu', None, B('g_afficher_texte_valeur', None, {'TEXTE': V(B('g_reseau_expediteur')), 'VALEUR': V(B('g_reseau_message'))}), y=560)),
       points=2),
    ex('8.4', 'Panne de réseau', "Ce programme n'arrive à joindre personne. Lance la simulation, lis la console, trouve l'erreur de paramétrage et corrige-la.",
       ["La console de la simulation explique pourquoi le message est perdu.",
        "Compare l'adresse de la carte et sa passerelle avec le réseau de la box : 192.168.1.0, masque 255.255.255.0.",
        "L'adresse 192.168.2.20 et la passerelle 192.168.2.1 sont dans un autre réseau : remplace-les par 192.168.1.20 et 192.168.1.1."],
       {'bloc': 'g_wifi_ip_fixe', 'textes': {'IP': IP_LIBRE, 'MASQUE': r'^255\.255\.255\.0$', 'PASSERELLE': r'^192\.168\.1\.1$'}},
       SOL(START(IPFIXE('192.168.1.20'), WIFI(), ENVOI(T('test'), '192.168.1.30')), LOOP())),
    ex('8.5', 'Question à Internet', "Interroge un serveur sur Internet (par exemple http://example.com) et affiche sa réponse ; observe dans la console le trajet de la requête.",
       ["Pour sortir du réseau local, la requête passe par la passerelle : la box, qui joue le rôle de routeur.",
        "Le bloc « contenu de la page web … » envoie une requête au serveur et renvoie sa réponse.",
        "Au démarrage : « se connecter au Wi-Fi », puis « afficher contenu de la page web \"http://example.com\" »."],
       {'tous': [{'bloc': 'g_wifi_connecter'}, {'bloc': AFFICHAGES, 'contient': {'bloc': 'g_http_get'}}]},
       SOL(START(WIFI(), AFF(B('g_http_get', None, {'URL': T('http://example.com')}))), LOOP())),
    ex('8.6', 'Mon propre réseau', "Fais de la carte un point d'accès Wi-Fi (un réseau indépendant de celui de l'établissement), protégé par un mot de passe d'au moins 8 caractères, et affiche son adresse IP.",
       ["Une carte peut créer son propre Wi-Fi : les autres cartes s'y connectent comme à une box, mais sans Internet.",
        "Le bloc « créer le point d'accès Wi-Fi … mot de passe … » est dans « Réseau » ; le mot de passe doit faire 8 caractères au moins.",
        "Au démarrage : « créer le point d'accès Wi-Fi \"Galaxia-1\" mot de passe \"galaxia123\" », puis « afficher adresse IP de la carte » (192.168.4.1)."],
       {'tous': [{'bloc': 'g_wifi_point_acces', 'textes': {'MDP': r'^.{8,}$'}}, {'bloc': AFFICHAGES, 'contient': {'bloc': 'g_wifi_ip'}}]},
       SOL(START(B('g_wifi_point_acces', None, {'SSID': T('Galaxia-1'), 'MDP': T('galaxia123')}), AFF(B('g_wifi_ip'))), LOOP())),
    ex('8.7', 'Message secret', "Envoie un message chiffré (clé 3) à la carte 192.168.1.20 quand on appuie sur A ; à la réception, déchiffre-le avant de l'afficher.",
       ["Chiffrer protège la confidentialité : quelqu'un qui intercepte le message ne peut pas le lire sans la clé.",
        "Le bloc « chiffrer … avec la clé … » (catégorie « Réseau ») décale chaque lettre ; « déchiffrer » fait le décalage inverse avec la même clé.",
        "« quand le bouton A » → envoyer « chiffrer \"rendez-vous a midi\" avec la clé 3 ». « quand un message réseau est reçu » → afficher « déchiffrer message réseau reçu avec la clé 3 »."],
       {'tous': [{'bloc': 'g_reseau_envoyer', 'contient': {'bloc': 'g_chiffrer', 'champ': {'MODE': 'chiffrer'}}},
                 {'bloc': 'g_reseau_recu', 'contient': {'bloc': 'g_chiffrer', 'champ': {'MODE': 'dechiffrer'}}}]},
       SOL(START(WIFI()), LOOP(),
           QUAND('g_quand_bouton', {'BOUTON': 'a'}, ENVOI(V(CESAR('chiffrer', B('text', {'TEXT': 'rendez-vous a midi'}))), '192.168.1.20')),
           QUAND('g_reseau_recu', None, AFF(CESAR('dechiffrer', B('g_reseau_message'))), y=560)),
       points=2),
]
# 8.4 : le programme de départ contient l'erreur à trouver (autre réseau)
N8[3]['depart'] = SOL(START(IPFIXE('192.168.2.20', '192.168.2.1'), WIFI(), ENVOI(T('test'), '192.168.1.30')), LOOP())

# Niveau 9 : vue Réseau (js/reseau-vue.js), dans l'esprit de Filius. Plans écrits comme le réseau d'exemple de la vue.
import copy
def APP(id_, type_, nom, x, y, **plus): return dict(id=id_, type=type_, nom=nom, x=x, y=y, **plus)
def HOTE(ip, gw, masque='255.255.255.0'): return dict(ip=ip, masque=masque, passerelle=gw)
def PLAN_EXEMPLE():
    return {
        'appareils': [
            APP('g1', 'galaxia', 'Galaxia 1', 60, 40, **HOTE('192.168.1.10', '192.168.1.1')),
            APP('g2', 'galaxia', 'Galaxia 2', 60, 160, **HOTE('192.168.1.11', '192.168.1.1')),
            APP('pc', 'pc', 'PC prof', 60, 280, **HOTE('192.168.1.20', '192.168.1.1')),
            APP('sw', 'switch', 'Switch', 280, 160),
            APP('r1', 'routeur', 'Routeur', 480, 160, interfaces={'l4': {'ip': '192.168.1.1', 'masque': '255.255.255.0'},
                                                                   'l5': {'ip': '10.0.0.1', 'masque': '255.255.255.0'}}, routes=[]),
            APP('sv', 'serveur', 'Serveur', 700, 160, page='Météo du jour : soleil, 21 °C', **HOTE('10.0.0.5', '10.0.0.1')),
        ],
        'liens': [dict(id='l1', a='g1', b='sw'), dict(id='l2', a='g2', b='sw'), dict(id='l3', a='pc', b='sw'),
                  dict(id='l4', a='sw', b='r1'), dict(id='l5', a='r1', b='sv')],
    }
def AVEC(plan, appareils=(), liens=(), routes=None, **modifs):
    p = copy.deepcopy(plan)
    p['appareils'] += list(appareils); p['liens'] += list(liens)
    for nom, champs in modifs.items():
        a = next(x for x in p['appareils'] if x['id'] == nom)
        for k, v in champs.items():
            if k == 'interfaces': a['interfaces'].update(v)
            else: a[k] = v
    for rid, rs in (routes or {}).items():
        next(x for x in p['appareils'] if x['id'] == rid)['routes'] = rs
    return p
PLAN_VIDE = {'appareils': [], 'liens': []}
# Deux réseaux locaux reliés par deux routeurs (3e) : le PC distant est derrière le routeur 2.
PLAN_DEUX = AVEC(PLAN_EXEMPLE(),
                 [APP('r2', 'routeur', 'Routeur 2', 480, 320, interfaces={'l6': {'ip': '192.168.9.2', 'masque': '255.255.255.0'},
                                                                           'l7': {'ip': '172.16.0.1', 'masque': '255.255.255.0'}}, routes=[]),
                  APP('p2', 'pc', 'PC distant', 700, 320, **HOTE('172.16.0.10', '172.16.0.1'))],
                 [dict(id='l6', a='r1', b='r2'), dict(id='l7', a='r2', b='p2')],
                 r1={'interfaces': {'l6': {'ip': '192.168.9.1', 'masque': '255.255.255.0'}}})
def RV(**regle): return {'reseau': regle}

N9 = [
    ex('9.1', 'Mon premier réseau local',
       "Dans la vue Réseau, construis un réseau local : deux Galaxia et un ordinateur reliés à un commutateur. Donne-leur des adresses du réseau 192.168.1.0 (masque 255.255.255.0), puis réussis un ping de l'ordinateur vers une Galaxia.",
       ["Ouvre la vue Réseau (bouton « Réseau » de la simulation). En mode Conception, la palette ajoute les appareils ; « Relier » trace les liaisons.",
        "Chaque appareil reçoit une adresse différente : 192.168.1.10, 192.168.1.11, 192.168.1.20… avec le masque 255.255.255.0. Le commutateur n'a pas d'adresse.",
        "Relie chaque appareil au commutateur, règle les adresses, puis passe en mode Simulation : clique sur l'ordinateur et envoie un ping vers 192.168.1.10."],
       RV(tous=[{'appareils_min': {'galaxia': 2, 'pc': 1, 'switch': 1}}, {'ping': {'de': 'type:pc', 'vers': 'type:galaxia'}}]),
       None),
    ex('9.2', 'Ajouter un objet connecté',
       "Ajoute au réseau une troisième Galaxia, reliée au commutateur, avec une adresse IP libre : elle doit pouvoir joindre le serveur 10.0.0.5, sans créer de conflit d'adresses.",
       ["Regarde les adresses déjà prises dans le réseau 192.168.1.0 (Galaxia 1, Galaxia 2, PC prof, routeur).",
        "La nouvelle Galaxia a besoin d'une adresse libre, du masque 255.255.255.0 et de la passerelle 192.168.1.1 (le routeur) pour sortir du réseau local.",
        "Ajoute « Galaxia 3 », relie-la au commutateur, donne-lui 192.168.1.12, masque 255.255.255.0, passerelle 192.168.1.1, puis teste un ping vers 10.0.0.5."],
       RV(tous=[{'ping': {'de': 'Galaxia 3', 'vers': '10.0.0.5'}}, {'sans_conflit': True}]),
       None),
    ex('9.3', 'Panne d\'adressage',
       "La Galaxia 2 et le PC prof n'arrivent plus à joindre le serveur. Teste-les avec un ping, lis le journal des paquets, trouve les deux erreurs de réglage et corrige-les.",
       ["Le journal des paquets indique à quel endroit et pourquoi le paquet se perd.",
        "Compare l'adresse et la passerelle de chaque appareil avec celles du réseau 192.168.1.0 et de son routeur (192.168.1.1).",
        "Galaxia 2 a une adresse d'un autre réseau (192.168.2.11 → 192.168.1.11) ; le PC prof a une mauvaise passerelle (192.168.1.254 → 192.168.1.1)."],
       RV(tous=[{'ping': {'de': 'Galaxia 2', 'vers': '10.0.0.5'}}, {'ping': {'de': 'PC prof', 'vers': '10.0.0.5'}}]),
       None, points=2),
    ex('9.4', 'Le programme dans le réseau',
       "Associe la Galaxia 1 du plan à cette carte (réglage « Programme exécuté »), puis écris un programme qui se connecte et, quand on appuie sur A, envoie « bonjour » à la Galaxia 2 (192.168.1.11). Lance la simulation et observe le paquet sur le plan.",
       ["Dans la vue Réseau, mode Conception, clique sur Galaxia 1 : le menu « Programme exécuté » relie cette Galaxia au programme de l'éditeur.",
        "Le programme utilise « se connecter au Wi-Fi » puis « envoyer … à l'adresse IP … » (catégorie Réseau) ; l'adresse de la carte vient du plan.",
        "Galaxia 1 → « Carte principale » (ou Carte 1 dans le multi-éditeur). Programme : « au démarrage » se connecter ; « quand le bouton A » envoyer \"bonjour\" à \"192.168.1.11\"."],
       {'tous': [RV(carte_associee=True), {'bloc': 'g_wifi_connecter'}, {'bloc': 'g_reseau_envoyer', 'ancetre': 'g_quand_bouton'}]},
       SOL(START(WIFI()), LOOP(), QUAND('g_quand_bouton', {'BOUTON': 'a'}, ENVOI(T('bonjour'), '192.168.1.11')))),
    ex('9.5', 'Le rôle du routeur',
       "Le PC distant (172.16.0.10) est dans un autre réseau, derrière le Routeur 2. Complète les tables de routage pour que Galaxia 1 réussisse un ping vers lui (aller ET retour).",
       ["Un routeur connaît seulement les réseaux qui lui sont directement reliés ; pour les autres, il lui faut une ligne dans sa table de routage.",
        "Le Routeur doit savoir que 172.16.0.0 se joint par 192.168.9.2 ; le Routeur 2 doit savoir, pour la réponse, que 192.168.1.0 se joint par 192.168.9.1.",
        "Routeur : ajouter la route 172.16.0.0 / 255.255.255.0 → 192.168.9.2. Routeur 2 : ajouter 192.168.1.0 / 255.255.255.0 → 192.168.9.1. Puis ping de Galaxia 1 vers 172.16.0.10."],
       RV(ping={'de': 'Galaxia 1', 'vers': '172.16.0.10'}),
       None, points=2),
    ex('9.6', 'Un serveur web à moi',
       "Change le texte de la page du serveur, puis obtiens cette page depuis la Galaxia 2 par une requête web.",
       ["Le serveur web renvoie sa page à qui la lui demande : c'est le rôle d'un serveur.",
        "En mode Conception, clique sur le serveur pour modifier « Page web servie ». En mode Simulation, une requête web part d'un appareil vers l'adresse du serveur.",
        "Écris par exemple « Bienvenue au collège » dans la page du serveur, puis, en mode Simulation, clique sur Galaxia 2 et envoie une requête web vers 10.0.0.5."],
       RV(tous=[{'page_sauf': 'Météo du jour : soleil, 21 °C'}, {'web': {'de': 'Galaxia 2', 'vers': '10.0.0.5'}}]),
       None),
]
# Plans de départ et solutions (vue Réseau ouverte au lancement de l'exercice)
GAL3 = APP('g3', 'galaxia', 'Galaxia 3', 60, 400, **HOTE('192.168.1.12', '192.168.1.1'))
DEPARTS = {
    '9.1': (PLAN_VIDE, {'appareils': [APP('a', 'galaxia', 'Galaxia 1', 60, 40, **HOTE('192.168.1.10', '')),
                                      APP('b', 'galaxia', 'Galaxia 2', 60, 160, **HOTE('192.168.1.11', '')),
                                      APP('c', 'pc', 'PC 1', 60, 280, **HOTE('192.168.1.20', '')), APP('d', 'switch', 'Switch 1', 300, 160)],
                        'liens': [dict(id='x1', a='a', b='d'), dict(id='x2', a='b', b='d'), dict(id='x3', a='c', b='d')]}),
    '9.2': (PLAN_EXEMPLE(), AVEC(PLAN_EXEMPLE(), [GAL3], [dict(id='l8', a='g3', b='sw')])),
    '9.3': (AVEC(PLAN_EXEMPLE(), g2={'ip': '192.168.2.11'}, pc={'passerelle': '192.168.1.254'}), PLAN_EXEMPLE()),
    '9.4': (PLAN_EXEMPLE(), AVEC(PLAN_EXEMPLE(), g1={'carte': 'Carte principale'})),
    '9.5': (PLAN_DEUX, AVEC(PLAN_DEUX, routes={'r1': [{'reseau': '172.16.0.0', 'masque': '255.255.255.0', 'via': '192.168.9.2'}],
                                               'r2': [{'reseau': '192.168.1.0', 'masque': '255.255.255.0', 'via': '192.168.9.1'}]})),
    '9.6': (PLAN_EXEMPLE(), AVEC(PLAN_EXEMPLE(), sv={'page': 'Bienvenue au collège'})),
}
for e in N9:
    depart, solution = DEPARTS[e['id']]
    e['depart_reseau'] = depart
    e['solution_reseau'] = solution
    e['ouvrir_reseau'] = True
    if e['solution'] is None: del e['solution']

donnees = {
    'titre': 'Exercices pas à pas — EasyBloc Galaxia',
    'aide_enseignant': "Ce fichier est fabriqué par outils/exercices/generer-exercices.py : modifiez ce script, puis relancez-le "
        "(python outils/exercices/generer-exercices.py). Chaque exercice a : id (unique, ne plus le changer une fois utilisé : la "
        "progression des élèves s'y rattache), titre, consigne, indices (3, du plus vague au plus précis), regle, solution (blocs "
        "au format Blockly) et points (1 par défaut). Règle = un bloc à trouver : bloc (type ou liste de types), champ {NOM: valeur}, "
        "dans [types du bloc racine], ancetre (type d'un bloc parent), contient (bloc ou liste de blocs à trouver à l'intérieur), "
        "min (nombre minimal, 1 par défaut), entrees {ENTREE: nombre}, texte_sauf, textes {ENTREE: motif (expression régulière) du texte posé dans cette entrée}. Vue Réseau : reseau {appareils_min {type: n}, ping {de, vers}, web {de, vers}, sans_conflit, carte_associee, page_sauf}, avec de = nom d'appareil ou « type:galaxia » ; depart_reseau et solution_reseau = plans ; ouvrir_reseau ouvre la vue. Plusieurs règles se combinent avec tous: [...] ou ou: [...].",
    'niveaux': [
        {'id': 'n1', 'titre': 'Niveau 1 — Premiers pas', 'exercices': N1},
        {'id': 'n2', 'titre': 'Niveau 2 — Le temps', 'exercices': N2},
        {'id': 'n3', 'titre': 'Niveau 3 — Boutons, touches et gestes', 'exercices': N3},
        {'id': 'n4', 'titre': 'Niveau 4 — Décider et mémoriser', 'exercices': N4},
        {'id': 'n5', 'titre': 'Niveau 5 — Capteurs, graphique et radio', 'exercices': N5},
        {'id': 'n6', 'titre': 'Niveau 6 — Modules Grove', 'exercices': NIV_GROVE},
        {'id': 'n7', 'titre': 'Niveau 7 — Projets', 'exercices': N7},
        {'id': 'n8', 'titre': 'Niveau 8 — Réseaux', 'exercices': N8},
        {'id': 'n9', 'titre': 'Niveau 9 — Simulation de réseau', 'exercices': N9},
    ],
}
ids = [e['id'] for n in donnees['niveaux'] for e in n['exercices']]
assert len(ids) == len(set(ids)), 'id en double'
with open(SORTIE, 'w', encoding='utf-8') as f:
    json.dump(donnees, f, ensure_ascii=False, indent=1)
print(len(ids), 'exercices écrits dans exercices.json')
