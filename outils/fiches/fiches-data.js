var EXEMPLES_GROVE_MB = {"grove_ruban_couleur":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_ruban_couleur","fields":{"COULEUR":"0xFF0000"},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_ruban_effacer"}}}}}}}}],"grove_ruban_effacer":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_ruban_couleur","fields":{"COULEUR":"0xFF0000"},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_ruban_effacer"}}}}}}}}],"grove_ruban_couleur_index":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_ruban_couleur_index","fields":{"COULEUR":"0x00FF00"},"inputs":{"INDEX":{"block":{"type":"math_number","fields":{"NUM":0}}}},"next":{"block":{"type":"grove_ruban_couleur_index","fields":{"COULEUR":"0x0000FF"},"inputs":{"INDEX":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_ruban_effacer_index":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_ruban_couleur","fields":{"COULEUR":"0xFF0000"},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_ruban_effacer_index","inputs":{"INDEX":{"block":{"type":"math_number","fields":{"NUM":0}}}}}}}}}}}}],"grove_ruban_perso":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_ruban_perso","inputs":{"R":{"block":{"type":"math_number","fields":{"NUM":255}}},"V":{"block":{"type":"math_number","fields":{"NUM":128}}},"B":{"block":{"type":"math_number","fields":{"NUM":0}}}}}}}}],"grove_ruban_perso_index":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_ruban_perso_index","inputs":{"INDEX":{"block":{"type":"math_number","fields":{"NUM":0}}},"R":{"block":{"type":"math_number","fields":{"NUM":255}}},"V":{"block":{"type":"math_number","fields":{"NUM":0}}},"B":{"block":{"type":"math_number","fields":{"NUM":128}}}}}}}}],"grove_4d_nombre":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_4d_nombre","inputs":{"VALEUR":{"block":{"type":"math_number","fields":{"NUM":1234}}}}}}}}],"grove_4d_chiffre":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_4d_chiffre","inputs":{"VALEUR":{"block":{"type":"math_number","fields":{"NUM":7}}},"POSITION":{"block":{"type":"math_number","fields":{"NUM":2}}}}}}}}],"grove_4d_points":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_4d_nombre","inputs":{"VALEUR":{"block":{"type":"math_number","fields":{"NUM":1234}}}},"next":{"block":{"type":"grove_4d_points","fields":{"ETAT":"True"}}}}}}}],"grove_4d_effacer":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_4d_nombre","inputs":{"VALEUR":{"block":{"type":"math_number","fields":{"NUM":1234}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_4d_effacer"}}}}}}}}],"grove_ultrason_cm":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_ultrason_cm","fields":{"BROCHE":"pin0"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_ultrason_pouces":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_ultrason_pouces","fields":{"BROCHE":"pin0"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_joystick_direction":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"controls_if","inputs":{"IF0":{"block":{"type":"grove_joystick_direction","fields":{"X":"pin0","Y":"pin1","DIRECTION":"haut"}}},"DO0":{"block":{"type":"afficher_icone","fields":{"ICONE":"HAPPY"}}}}}}}}],"grove_gestes_est":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"controls_if","inputs":{"IF0":{"block":{"type":"grove_gestes_est","fields":{"GESTE":"haut"}}},"DO0":{"block":{"type":"afficher_icone","fields":{"ICONE":"HAPPY"}}}}}}}}],"grove_th_mesure":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_th_mesure","fields":{"GRANDEUR":"c"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_scd30_lire":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_scd30_lire","fields":{"GRANDEUR":"co2"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_scd41_lire":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_scd41_lire","fields":{"GRANDEUR":"co2"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_lcd_init":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_lcd_texte","inputs":{"TEXTE":{"block":{"type":"text","fields":{"TEXT":"Bonjour"}}},"X":{"block":{"type":"math_number","fields":{"NUM":0}}},"Y":{"block":{"type":"math_number","fields":{"NUM":0}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_lcd_effacer"}}}}}}}}],"grove_lcd_texte":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_lcd_texte","inputs":{"TEXTE":{"block":{"type":"text","fields":{"TEXT":"Bonjour"}}},"X":{"block":{"type":"math_number","fields":{"NUM":0}}},"Y":{"block":{"type":"math_number","fields":{"NUM":0}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_lcd_effacer"}}}}}}}}],"grove_lcd_effacer":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_lcd_texte","inputs":{"TEXTE":{"block":{"type":"text","fields":{"TEXT":"Bonjour"}}},"X":{"block":{"type":"math_number","fields":{"NUM":0}}},"Y":{"block":{"type":"math_number","fields":{"NUM":0}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_lcd_effacer"}}}}}}}}],"grove_lcd_alimenter":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_lcd_texte","inputs":{"TEXTE":{"block":{"type":"text","fields":{"TEXT":"Bonjour"}}},"X":{"block":{"type":"math_number","fields":{"NUM":0}}},"Y":{"block":{"type":"math_number","fields":{"NUM":0}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_lcd_effacer"}}}}}}}}],"grove_lcdrgb_init":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_lcdrgb_fond_couleur","fields":{"COULEUR":"0x0000FF"},"next":{"block":{"type":"grove_lcdrgb_texte","inputs":{"TEXTE":{"block":{"type":"text","fields":{"TEXT":"Bonjour"}}},"X":{"block":{"type":"math_number","fields":{"NUM":0}}},"Y":{"block":{"type":"math_number","fields":{"NUM":0}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_lcdrgb_retro","fields":{"ETAT":"False"}}}}}}}}}}}],"grove_lcdrgb_texte":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_lcdrgb_fond_couleur","fields":{"COULEUR":"0x0000FF"},"next":{"block":{"type":"grove_lcdrgb_texte","inputs":{"TEXTE":{"block":{"type":"text","fields":{"TEXT":"Bonjour"}}},"X":{"block":{"type":"math_number","fields":{"NUM":0}}},"Y":{"block":{"type":"math_number","fields":{"NUM":0}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_lcdrgb_retro","fields":{"ETAT":"False"}}}}}}}}}}}],"grove_lcdrgb_effacer":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_lcdrgb_fond_couleur","fields":{"COULEUR":"0x0000FF"},"next":{"block":{"type":"grove_lcdrgb_texte","inputs":{"TEXTE":{"block":{"type":"text","fields":{"TEXT":"Bonjour"}}},"X":{"block":{"type":"math_number","fields":{"NUM":0}}},"Y":{"block":{"type":"math_number","fields":{"NUM":0}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_lcdrgb_retro","fields":{"ETAT":"False"}}}}}}}}}}}],"grove_lcdrgb_alimenter":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_lcdrgb_fond_couleur","fields":{"COULEUR":"0x0000FF"},"next":{"block":{"type":"grove_lcdrgb_texte","inputs":{"TEXTE":{"block":{"type":"text","fields":{"TEXT":"Bonjour"}}},"X":{"block":{"type":"math_number","fields":{"NUM":0}}},"Y":{"block":{"type":"math_number","fields":{"NUM":0}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_lcdrgb_retro","fields":{"ETAT":"False"}}}}}}}}}}}],"grove_lcdrgb_fond_couleur":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_lcdrgb_fond_couleur","fields":{"COULEUR":"0x0000FF"},"next":{"block":{"type":"grove_lcdrgb_texte","inputs":{"TEXTE":{"block":{"type":"text","fields":{"TEXT":"Bonjour"}}},"X":{"block":{"type":"math_number","fields":{"NUM":0}}},"Y":{"block":{"type":"math_number","fields":{"NUM":0}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_lcdrgb_retro","fields":{"ETAT":"False"}}}}}}}}}}}],"grove_lcdrgb_fond_rvb":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_lcdrgb_fond_couleur","fields":{"COULEUR":"0x0000FF"},"next":{"block":{"type":"grove_lcdrgb_texte","inputs":{"TEXTE":{"block":{"type":"text","fields":{"TEXT":"Bonjour"}}},"X":{"block":{"type":"math_number","fields":{"NUM":0}}},"Y":{"block":{"type":"math_number","fields":{"NUM":0}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_lcdrgb_retro","fields":{"ETAT":"False"}}}}}}}}}}}],"grove_lcdrgb_retro":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_lcdrgb_fond_couleur","fields":{"COULEUR":"0x0000FF"},"next":{"block":{"type":"grove_lcdrgb_texte","inputs":{"TEXTE":{"block":{"type":"text","fields":{"TEXT":"Bonjour"}}},"X":{"block":{"type":"math_number","fields":{"NUM":0}}},"Y":{"block":{"type":"math_number","fields":{"NUM":0}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_lcdrgb_retro","fields":{"ETAT":"False"}}}}}}}}}}}],"grove_moteur_vitesse":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_moteur_vitesse","fields":{"CANAL":"1"},"inputs":{"VITESSE":{"block":{"type":"math_number","fields":{"NUM":50}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_moteur_action","fields":{"ACTION":"arret","CANAL":"1"}}}}}}}}}],"grove_moteur_action":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_moteur_vitesse","fields":{"CANAL":"1"},"inputs":{"VITESSE":{"block":{"type":"math_number","fields":{"NUM":50}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_moteur_action","fields":{"ACTION":"arret","CANAL":"1"}}}}}}}}}],"grove_led_etat":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"grove_led_etat","fields":{"ETAT":"1","BROCHE":"pin0"},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}},"next":{"block":{"type":"grove_led_etat","fields":{"ETAT":"0","BROCHE":"pin0"},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}}}}}],"grove_led_luminosite":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_led_luminosite","fields":{"BROCHE":"pin0"},"inputs":{"NIVEAU":{"block":{"type":"math_number","fields":{"NUM":512}}}}}}}}],"grove_ruban_definir":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_ruban_definir","fields":{"BROCHE":"pin0","NB":16},"next":{"block":{"type":"grove_ruban_luminosite","inputs":{"NIVEAU":{"block":{"type":"math_number","fields":{"NUM":50}}}},"next":{"block":{"type":"grove_ruban_couleur","fields":{"COULEUR":"0xFF0000"}}}}}}}}}],"grove_ruban_luminosite":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_ruban_definir","fields":{"BROCHE":"pin0","NB":16},"next":{"block":{"type":"grove_ruban_luminosite","inputs":{"NIVEAU":{"block":{"type":"math_number","fields":{"NUM":50}}}},"next":{"block":{"type":"grove_ruban_couleur","fields":{"COULEUR":"0xFF0000"}}}}}}}}}],"grove_4d_definir":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_4d_definir","fields":{"CLK":"pin0","DIO":"pin1"},"next":{"block":{"type":"grove_4d_luminosite","inputs":{"NIVEAU":{"block":{"type":"math_number","fields":{"NUM":3}}}},"next":{"block":{"type":"grove_4d_nombre","inputs":{"VALEUR":{"block":{"type":"math_number","fields":{"NUM":1234}}}}}}}}}}}}],"grove_4d_luminosite":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_4d_definir","fields":{"CLK":"pin0","DIO":"pin1"},"next":{"block":{"type":"grove_4d_luminosite","inputs":{"NIVEAU":{"block":{"type":"math_number","fields":{"NUM":3}}}},"next":{"block":{"type":"grove_4d_nombre","inputs":{"VALEUR":{"block":{"type":"math_number","fields":{"NUM":1234}}}}}}}}}}}}],"grove_joystick_valeur":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_joystick_valeur","fields":{"BROCHE":"pin0"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_barre_niveau":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"grove_barre_niveau","fields":{"PORT":"pin0, pin14"},"inputs":{"NIVEAU":{"block":{"type":"math_arithmetic","fields":{"OP":"DIVIDE"},"inputs":{"A":{"block":{"type":"grove_lumiere","fields":{"BROCHE":"pin1","UNITE":"brut"}}},"B":{"block":{"type":"math_number","fields":{"NUM":100}}}}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":0.2}}}}}}}}}}],"grove_barre_led":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"controls_for","fields":{"VAR":{"name":"i"}},"inputs":{"FROM":{"block":{"type":"math_number","fields":{"NUM":1}}},"TO":{"block":{"type":"math_number","fields":{"NUM":10}}},"BY":{"block":{"type":"math_number","fields":{"NUM":1}}},"DO":{"block":{"type":"grove_barre_led","fields":{"PORT":"pin0, pin14","ETAT":"1"},"inputs":{"LED":{"block":{"type":"variables_get","fields":{"VAR":{"name":"i"}}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"ms"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":100}}}},"next":{"block":{"type":"grove_barre_led","fields":{"PORT":"pin0, pin14","ETAT":"0"},"inputs":{"LED":{"block":{"type":"variables_get","fields":{"VAR":{"name":"i"}}}}}}}}}}}}}}}}],"grove_bmp280":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_bmp280","fields":{"GRANDEUR":"pression"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_sgp30":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"controls_if","fields":{},"inputs":{"IF0":{"block":{"type":"logic_compare","fields":{"OP":"GT"},"inputs":{"A":{"block":{"type":"grove_sgp30","fields":{"GRANDEUR":"cov"}}},"B":{"block":{"type":"math_number","fields":{"NUM":500}}}}}},"DO0":{"block":{"type":"afficher_icone","fields":{"ICONE":"SAD"}}}},"next":{"block":{"type":"controls_if","inputs":{"IF0":{"block":{"type":"logic_compare","fields":{"OP":"LTE"},"inputs":{"A":{"block":{"type":"grove_sgp30","fields":{"GRANDEUR":"cov"}}},"B":{"block":{"type":"math_number","fields":{"NUM":500}}}}}},"DO0":{"block":{"type":"afficher_icone","fields":{"ICONE":"HAPPY"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}}}],"grove_rtc_regler":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_rtc_regler","inputs":{"JOUR":{"block":{"type":"math_number","fields":{"NUM":1}}},"MOIS":{"block":{"type":"math_number","fields":{"NUM":9}}},"ANNEE":{"block":{"type":"math_number","fields":{"NUM":2026}}},"HEURE":{"block":{"type":"math_number","fields":{"NUM":8}}},"MINUTE":{"block":{"type":"math_number","fields":{"NUM":0}}},"SECONDE":{"block":{"type":"math_number","fields":{"NUM":0}}}}}}}},{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"faire_defiler","inputs":{"VALEUR":{"block":{"type":"grove_rtc_texte"}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":5}}}}}}}}}}],"grove_rtc_texte":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_rtc_regler","inputs":{"JOUR":{"block":{"type":"math_number","fields":{"NUM":1}}},"MOIS":{"block":{"type":"math_number","fields":{"NUM":9}}},"ANNEE":{"block":{"type":"math_number","fields":{"NUM":2026}}},"HEURE":{"block":{"type":"math_number","fields":{"NUM":8}}},"MINUTE":{"block":{"type":"math_number","fields":{"NUM":0}}},"SECONDE":{"block":{"type":"math_number","fields":{"NUM":0}}}}}}}},{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"faire_defiler","inputs":{"VALEUR":{"block":{"type":"grove_rtc_texte"}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":5}}}}}}}}}}],"grove_rtc_lire":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"controls_if","inputs":{"IF0":{"block":{"type":"logic_operation","fields":{"OP":"AND"},"inputs":{"A":{"block":{"type":"logic_compare","fields":{"OP":"EQ"},"inputs":{"A":{"block":{"type":"grove_rtc_lire","fields":{"CHAMP":"heure"}}},"B":{"block":{"type":"math_number","fields":{"NUM":7}}}}}},"B":{"block":{"type":"logic_compare","fields":{"OP":"EQ"},"inputs":{"A":{"block":{"type":"grove_rtc_lire","fields":{"CHAMP":"minute"}}},"B":{"block":{"type":"math_number","fields":{"NUM":30}}}}}}}}},"DO0":{"block":{"type":"grove_buzzer_bip","fields":{"BROCHE":"pin0"},"inputs":{"DUREE":{"block":{"type":"math_number","fields":{"NUM":500}}}}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_pca_init":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_pca_init","fields":{"ADRESSE":"0x7F"}}}}},{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"grove_pca_angle","inputs":{"VOIE":{"block":{"type":"math_number","fields":{"NUM":0}}},"ANGLE":{"block":{"type":"math_number","fields":{"NUM":0}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}},"next":{"block":{"type":"grove_pca_angle","inputs":{"VOIE":{"block":{"type":"math_number","fields":{"NUM":0}}},"ANGLE":{"block":{"type":"math_number","fields":{"NUM":180}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}}}}}],"grove_pca_angle":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_pca_init","fields":{"ADRESSE":"0x7F"}}}}},{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"grove_pca_angle","inputs":{"VOIE":{"block":{"type":"math_number","fields":{"NUM":0}}},"ANGLE":{"block":{"type":"math_number","fields":{"NUM":0}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}},"next":{"block":{"type":"grove_pca_angle","inputs":{"VOIE":{"block":{"type":"math_number","fields":{"NUM":0}}},"ANGLE":{"block":{"type":"math_number","fields":{"NUM":180}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}}}}}],"grove_pca_continu":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"grove_pca_continu","inputs":{"VOIE":{"block":{"type":"math_number","fields":{"NUM":1}}},"VITESSE":{"block":{"type":"math_number","fields":{"NUM":60}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_pca_continu","inputs":{"VOIE":{"block":{"type":"math_number","fields":{"NUM":1}}},"VITESSE":{"block":{"type":"math_number","fields":{"NUM":-60}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}}}}}}}}}}}}],"grove_bouton_lorsque":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"variables_set","fields":{"VAR":{"name":"compteur"}},"inputs":{"VALUE":{"block":{"type":"math_number","fields":{"NUM":0}}}}}}}},{"type":"grove_bouton_lorsque","fields":{"BROCHE":"pin0"},"inputs":{"DO":{"block":{"type":"math_change","fields":{"VAR":{"name":"compteur"}},"inputs":{"DELTA":{"block":{"type":"math_number","fields":{"NUM":1}}}},"next":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"variables_get","fields":{"VAR":{"name":"compteur"}}}}}}}}}}}],"grove_bouton_appuye":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"controls_if","inputs":{"IF0":{"block":{"type":"grove_bouton_appuye","fields":{"BROCHE":"pin0"}}},"DO0":{"block":{"type":"afficher_icone","fields":{"ICONE":"HEART"}}}}}}}}],"grove_lumiere":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_lumiere","fields":{"BROCHE":"pin1","UNITE":"pourcent"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_pir":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"controls_if","inputs":{"IF0":{"block":{"type":"grove_pir","fields":{"BROCHE":"pin0"}}},"DO0":{"block":{"type":"grove_buzzer_bip","fields":{"BROCHE":"pin1"},"inputs":{"DUREE":{"block":{"type":"math_number","fields":{"NUM":300}}}}}}}}}}}],"grove_buzzer_bip":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"controls_if","inputs":{"IF0":{"block":{"type":"grove_pir","fields":{"BROCHE":"pin0"}}},"DO0":{"block":{"type":"grove_buzzer_bip","fields":{"BROCHE":"pin1"},"inputs":{"DUREE":{"block":{"type":"math_number","fields":{"NUM":300}}}}}}}}}}}],"grove_buzzer_etat":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"grove_buzzer_etat","fields":{"BROCHE":"pin0","ETAT":"1"},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}},"next":{"block":{"type":"grove_buzzer_etat","fields":{"BROCHE":"pin0","ETAT":"0"},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}}}}}],"grove_relais":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"grove_relais","fields":{"BROCHE":"pin0","ETAT":"1"},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_relais","fields":{"BROCHE":"pin0","ETAT":"0"},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}}}}}}}}}}}}],"grove_oled_init":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_oled_init","next":{"block":{"type":"grove_oled_texte","inputs":{"TEXTE":{"block":{"type":"text","fields":{"TEXT":"Bonjour"}}},"X":{"block":{"type":"math_number","fields":{"NUM":0}}},"Y":{"block":{"type":"math_number","fields":{"NUM":0}}}},"next":{"block":{"type":"grove_oled_texte","inputs":{"TEXTE":{"block":{"type":"text","fields":{"TEXT":"micro:bit"}}},"X":{"block":{"type":"math_number","fields":{"NUM":0}}},"Y":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_oled_effacer"}}}}}}}}}}}}],"grove_oled_texte":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_oled_init","next":{"block":{"type":"grove_oled_texte","inputs":{"TEXTE":{"block":{"type":"text","fields":{"TEXT":"Bonjour"}}},"X":{"block":{"type":"math_number","fields":{"NUM":0}}},"Y":{"block":{"type":"math_number","fields":{"NUM":0}}}},"next":{"block":{"type":"grove_oled_texte","inputs":{"TEXTE":{"block":{"type":"text","fields":{"TEXT":"micro:bit"}}},"X":{"block":{"type":"math_number","fields":{"NUM":0}}},"Y":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_oled_effacer"}}}}}}}}}}}}],"grove_oled_effacer":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_oled_init","next":{"block":{"type":"grove_oled_texte","inputs":{"TEXTE":{"block":{"type":"text","fields":{"TEXT":"Bonjour"}}},"X":{"block":{"type":"math_number","fields":{"NUM":0}}},"Y":{"block":{"type":"math_number","fields":{"NUM":0}}}},"next":{"block":{"type":"grove_oled_texte","inputs":{"TEXTE":{"block":{"type":"text","fields":{"TEXT":"micro:bit"}}},"X":{"block":{"type":"math_number","fields":{"NUM":0}}},"Y":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":2}}}},"next":{"block":{"type":"grove_oled_effacer"}}}}}}}}}}}}],"grove_potentiometre":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_potentiometre","fields":{"BROCHE":"pin0","UNITE":"angle"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_joystick_bouton":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"controls_if","inputs":{"IF0":{"block":{"type":"grove_joystick_bouton","fields":{"BROCHE":"pin0"}}},"DO0":{"block":{"type":"afficher_icone","fields":{"ICONE":"HEART"}}}}}}}}],"grove_gestes_init":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_gestes_init"}}}},{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_gestes_lire"}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_gestes_lire":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_gestes_init"}}}},{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_gestes_lire"}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_th_init":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_th_init"}}}},{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_th_mesure","fields":{"GRANDEUR":"h"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_dht11_definir":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_dht11_definir","fields":{"BROCHE":"pin1"}}}}},{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_dht11_mesure","fields":{"GRANDEUR":"c"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_dht11_mesure":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_dht11_definir","fields":{"BROCHE":"pin1"}}}}},{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_dht11_mesure","fields":{"GRANDEUR":"c"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_dht22_definir":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_dht22_definir","fields":{"BROCHE":"pin1"}}}}},{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_dht22_mesure","fields":{"GRANDEUR":"c"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_dht22_mesure":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_dht22_definir","fields":{"BROCHE":"pin1"}}}}},{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_dht22_mesure","fields":{"GRANDEUR":"c"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_couleur_init":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_couleur_init"}}}},{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_couleur_lire","fields":{"CANAL":"rouge"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_couleur_lire":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_couleur_init"}}}},{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_couleur_lire","fields":{"CANAL":"rouge"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_moteur_defaut":[{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_moteur_defaut","fields":{"CANAL":"1"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_scd30_init":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_scd30_init"}}}},{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_scd30_lire","fields":{"GRANDEUR":"co2"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}],"grove_scd41_init":[{"type":"au_demarrage","inputs":{"DO":{"block":{"type":"grove_scd41_init"}}}},{"type":"boucle_infinie","inputs":{"DO":{"block":{"type":"afficher_valeur","inputs":{"VALEUR":{"block":{"type":"grove_scd41_lire","fields":{"GRANDEUR":"co2"}}}},"next":{"block":{"type":"attendre_temps","fields":{"UNITE":"s"},"inputs":{"TEMPS":{"block":{"type":"math_number","fields":{"NUM":1}}}}}}}}}}]};
/* ══════════════════════════════════════════════════════════════════════════
   EasyBloc Galaxia — données des fiches d'aide (clic droit > « Expliquer ce bloc »).
   Fichier ASSEMBLÉ par outils/fiches/assembler.py à partir de :
     fiches-entete.js    (ce texte et les aides d'écriture des exemples)
     fiches-standard.txt (fiches des blocs standard, reprises d'EasyBloc micro:bit telles quelles)
     fiches-galaxia.js   (fiches des blocs propres à la Galaxia, et corrections des fiches standard)
   Même schéma que la micro:bit : t, titre, sert, valeur, util, savoir, legende, exemple ; **mot** = gras.
   Les fiches standard écrivent leurs exemples avec les aides de la micro:bit (ICONE, DEFILE, AFF, START…) :
   ici, ces aides fabriquent des blocs Galaxia (une icône devient une couleur de la LED).
   ══════════════════════════════════════════════════════════════════════════ */
/* Blocs micro:bit cités par les fiches reprises -> blocs Galaxia (type, champs, nom des entrées). */
var VERS_GALAXIA = {
  au_demarrage: { type: 'g_au_demarrage' },
  boucle_infinie: { type: 'g_toujours' },
  afficher_valeur: { type: 'g_afficher', entrees: { VALEUR: 'VALUE' } },
  faire_defiler: { type: 'g_afficher', entrees: { VALEUR: 'VALUE' } },
  afficher_console: { type: 'g_afficher', entrees: { VALEUR: 'VALUE', TEXTE: 'VALUE' } },
  attendre_temps: { type: 'g_attendre' },
  effacer_ecran: { type: 'g_led_eteindre' },
  capteur_temperature: { type: 'g_temperature' },
  bouton_est_appuye: { type: 'g_bouton_est', champs: function (c) { return { BOUTON: c.BOUTON || 'a', ETAT: 'is_' }; } },
  lorsque_bouton: { type: 'g_quand_bouton', champs: function (c) { return { BOUTON: c.BOUTON === 'b' ? 'b' : 'a' }; } },
  lorsque_geste: { type: 'g_quand_geste', champs: function () { return { GESTE: 'shake' }; } },
};
var COULEURS_ICONES = { HAPPY: '#00ff00', SAD: '#ff0000', HEART: '#ff0066' };

function B(type, champs, entrees) {
  var conv = VERS_GALAXIA[type];
  if (conv) {
    type = conv.type;
    if (conv.champs) champs = conv.champs(champs || {});
    else if (type === 'g_led_eteindre' || type === 'g_temperature' || type === 'g_au_demarrage' || type === 'g_toujours') champs = null;
    if (entrees && conv.entrees) {
      var e = {};
      Object.keys(entrees).forEach(function (k) { e[conv.entrees[k] || k] = entrees[k]; });
      entrees = e;
    }
  }
  var b = { type: type }; if (champs) b.fields = champs; if (entrees) b.inputs = entrees; return b;
}
function V(b) { return { block: b }; }
function N(n) { return V(B('math_number', { NUM: n })); }
function S() { var bs = Array.prototype.slice.call(arguments); for (var i = bs.length - 2; i >= 0; i--) bs[i].next = { block: bs[i + 1] }; return { block: bs[0] }; }
function T(s) { return V(B('text', { TEXT: s })); }
function ICONE(i) { return B('g_led_couleur', { COULEUR: COULEURS_ICONES[i] || '#ffffff' }); }
function COULEUR(c) { return B('g_led_couleur', { COULEUR: c }); }
function ATT(s) { return B('g_attendre', { UNITE: 's' }, { TEMPS: N(s) }); }
function ATTMS(ms) { return B('g_attendre', { UNITE: 'ms' }, { TEMPS: N(ms) }); }
function SI(cond, alors, sinon) { var b = B('controls_if', null, { IF0: V(cond), DO0: alors }); if (sinon) { b.extraState = { hasElse: true }; b.inputs.ELSE = sinon; } return b; }
function BOUTON(x) { return B('g_bouton_est', { BOUTON: x, ETAT: 'is_' }); }
function VAR(n) { return B('variables_get', { VAR: { name: n } }); }
function DEF(n, val) { return B('variables_set', { VAR: { name: n } }, { VALUE: val }); }
function AFF(v) { return B('g_afficher', null, { VALUE: V(v) }); }
function DEFILE(v) { return AFF(v); }
function APPEL(n) { return Object.assign(B('procedures_callnoreturn'), { extraState: { name: n } }); }
function START() { return B('g_au_demarrage', null, { DO: S.apply(null, arguments) }); }
function LOOP() { return B('g_toujours', null, { DO: S.apply(null, arguments) }); }
function QUAND(type, champs) { return B(type, champs, { DO: S.apply(null, Array.prototype.slice.call(arguments, 2)) }); }
function LISTE() { var a = Array.prototype.slice.call(arguments), e = {}; a.forEach(function (v, i) { e['ADD' + i] = v; });
  return V(Object.assign(B('lists_create_with', null, e), { extraState: { itemCount: a.length } })); }
function OBTENIR(liste, ou, n) { var b = B('lists_getIndex', { MODE: 'GET', WHERE: ou }, { VALUE: V(liste) }); if (n != null) b.inputs.AT = N(n); return b; }
function COMPARE(op, a, b) { return B('logic_compare', { OP: op }, { A: V(a), B: b }); }
function TJOIN(a, b) { return Object.assign(B('text_join', null, { ADD0: a, ADD1: b }), { extraState: { itemCount: 2 } }); }
function ETVAL(t, v) { return B('g_afficher_texte_valeur', null, { TEXTE: T(t), VALEUR: V(v) }); }

/** Programme d'exemple écrit en blocs micro:bit (JSON de l'aide micro:bit) -> blocs Galaxia. */
function convertirMB(blocs) {
  var conv = function (b) {
    if (!b || typeof b !== 'object') return b;
    var r = b.type === 'afficher_icone' ? ICONE(b.fields && b.fields.ICONE) : B(b.type, b.fields ? JSON.parse(JSON.stringify(b.fields)) : null, null);
    if (r.fields && r.fields.TEXT === 'micro:bit') r.fields.TEXT = 'Galaxia';
    if (r.fields && /^pin\d+, pin\d+$/.test(r.fields.PORT) && ['pin7, pin6', 'pin19, pin20'].indexOf(r.fields.PORT) < 0) r.fields.PORT = 'pin7, pin6';
    if (b.inputs) {
      var map = VERS_GALAXIA[b.type] && VERS_GALAXIA[b.type].entrees || {};
      r.inputs = {};
      Object.keys(b.inputs).forEach(function (k) {
        var v = b.inputs[k], n = {};
        if (v.block) n.block = conv(v.block);
        if (v.shadow) n.shadow = conv(v.shadow);
        r.inputs[map[k] || k] = n;
      });
    }
    if (b.extraState) r.extraState = b.extraState;
    if (b.next) r.next = { block: conv(b.next.block) };
    return r;
  };
  return (blocs || []).map(conv);
}

window.FICHES = [
  {
    t: 'controls_repeat_ext',
    titre: 'répéter … fois',
    sert: 'Répète les blocs placés dans « faire » le **nombre de fois** choisi, puis passe à la suite du programme.',
    util: [
      'Écrivez le nombre de tours dans la case, ou mettez-y un bloc qui renvoie un nombre (une variable, par exemple).',
      'Placez dans « faire » les blocs à répéter.',
    ],
    savoir: [
      'Avec **0** dans la case, les blocs de « faire » ne s\'exécutent pas.',
      'Pour connaître le numéro du tour en cours, utilisez plutôt le bloc « compter avec … de … à … par … ».',
    ],
    legende: 'Au démarrage, le cœur clignote 3 fois, puis un visage heureux reste affiché.',
    exemple: [B('au_demarrage', null, { DO: S(
      B('controls_repeat_ext', null, { TIMES: N(3), DO: S(ICONE('HEART'), ATT(0.5), B('effacer_ecran'), ATT(0.5)) }),
      ICONE('HAPPY')) })],
  },
  {
    t: 'controls_whileUntil',
    titre: 'répéter tant que … / répéter jusqu\'à ce que …',
    sert: 'Répète les blocs placés dans « faire » **tant qu\'une condition est vraie** (« tant que »), ou **jusqu\'à ce qu\'elle devienne vraie** (« jusqu\'à ce que »).',
    util: [
      'Choisissez « tant que » ou « jusqu\'à ce que » dans la liste du bloc.',
      'Accrochez dans la case une condition : un bloc qui renvoie vrai ou faux (bouton appuyé, comparaison…).',
      'Placez dans « faire » les blocs à répéter.',
    ],
    savoir: [
      'La condition est testée **au début de chaque tour** : si elle est déjà fausse (« tant que ») ou déjà vraie (« jusqu\'à ce que ») au départ, les blocs de « faire » ne s\'exécutent pas.',
      'Si la condition ne change jamais, la boucle ne s\'arrête jamais et la suite du programme ne s\'exécute pas.',
      'Dans le simulateur, une condition qui dépend d\'un bouton ou d\'un capteur ne peut pas changer pendant que la boucle tourne : une telle boucle ne fonctionne que sur la vraie carte. Dans le simulateur, testez plutôt le bouton avec un bloc « si » placé dans le bloc « répéter indéfiniment ».',
    ],
    legende: 'Au démarrage, la carte tire un nombre au hasard entre 1 et 6 et l\'affiche, jusqu\'à obtenir un 6 ; ensuite un visage heureux reste affiché.',
    exemple: [B('au_demarrage', null, { DO: S(
      B('variables_set', { VAR: { name: 'dé' } }, { VALUE: N(0) }),
      B('controls_whileUntil', { MODE: 'UNTIL' }, {
        BOOL: V(B('logic_compare', { OP: 'EQ' }, { A: V(B('variables_get', { VAR: { name: 'dé' } })), B: N(6) })),
        DO: S(B('variables_set', { VAR: { name: 'dé' } }, { VALUE: V(B('math_random_int', null, { FROM: N(1), TO: N(6) })) }),
              B('afficher_valeur', null, { VALEUR: V(B('variables_get', { VAR: { name: 'dé' } })) }), ATT(1)) }),
      ICONE('HAPPY')) })],
  },
  {
    t: 'controls_for',
    titre: 'compter avec … de … à … par …',
    sert: 'Répète les blocs placés dans « faire » en faisant **compter une variable** : elle prend la valeur de départ, puis augmente du pas choisi à chaque tour, jusqu\'à la valeur d\'arrivée.',
    util: [
      'Choisissez la variable dans la liste du bloc (**i** au départ).',
      'Écrivez la valeur de départ, la valeur d\'arrivée et le pas (de combien la variable change à chaque tour).',
      'Dans « faire », utilisez le bloc de la variable (catégorie « Variables ») pour connaître le numéro du tour.',
    ],
    savoir: [
      'La valeur d\'arrivée **est comprise** : « de 1 à 5 par 1 » fait 5 tours (1, 2, 3, 4, 5).',
      'Si la valeur de départ est plus grande que la valeur d\'arrivée, la variable diminue : « de 5 à 1 par 1 » compte 5, 4, 3, 2, 1.',
    ],
    legende: 'Au démarrage, les nombres 1, 2, 3, 4 et 5 s\'affichent l\'un après l\'autre, puis un visage heureux reste affiché.',
    exemple: [B('au_demarrage', null, { DO: S(
      B('controls_for', { VAR: { name: 'i' } }, { FROM: N(1), TO: N(5), BY: N(1),
        DO: S(B('afficher_valeur', null, { VALEUR: V(B('variables_get', { VAR: { name: 'i' } })) }), ATT(1)) }),
      ICONE('HAPPY')) })],
  },
  {
    t: 'controls_if',
    titre: 'si … faire … sinon …',
    sert: 'Exécute les blocs de « faire » **seulement si** une condition est vraie ; sinon, il peut exécuter d\'autres blocs (« sinon »).',
    util: [
      'Accrochez une condition dans la case « si » : un bloc qui renvoie vrai ou faux (bouton appuyé, comparaison…).',
      'Placez dans « faire » les blocs à exécuter quand la condition est vraie.',
      'Pour ajouter « sinon » ou « sinon si », cliquez sur la **roue dentée** du bloc et faites glisser les éléments voulus.',
    ],
    savoir: [
      'La condition est testée **une seule fois**, au passage du programme : placez le bloc dans le bloc « répéter indéfiniment » pour la surveiller sans arrêt.',
      'Avec plusieurs « sinon si », seule la **première** condition vraie est exécutée.',
    ],
    legende: 'Un visage heureux s\'affiche tant que le bouton A est appuyé, un visage triste sinon.',
    exemple: [LOOP(SI(BOUTON('a'), S(ICONE('HAPPY')), S(ICONE('SAD'))))],
  },
  {
    t: 'logic_ternary',
    titre: 'test … si vrai … si faux …',
    sert: 'Renvoie **une valeur ou une autre** selon une condition : la valeur « si vrai » quand la condition est vraie, la valeur « si faux » sinon.',
    valeur: 'texte',
    util: [
      'Accrochez la condition dans « test », puis une valeur dans « si vrai » et une autre dans « si faux ».',
      'Placez ce bloc là où une valeur est attendue : afficher, ranger dans une variable…',
    ],
    savoir: [
      'Le résultat a le type des valeurs choisies : un nombre, un texte… (ici, un texte).',
      'C\'est une forme courte du bloc « si … sinon », quand il s\'agit seulement de choisir une valeur.',
    ],
    legende: 'Au démarrage, la carte fait défiler « Chaud » si la température dépasse 25 °C, « Frais » sinon.',
    exemple: [START(DEFILE(B('logic_ternary', null, { IF: V(B('logic_compare', { OP: 'GT' }, { A: V(B('capteur_temperature')), B: N(25) })), THEN: T('Chaud'), ELSE: T('Frais') })))],
  },
  {
    t: 'logic_compare',
    titre: '… = …',
    sert: 'Compare deux valeurs et renvoie **vrai** ou **faux** : égal (=), différent (≠), plus petit (<), plus petit ou égal (≤), plus grand (>), plus grand ou égal (≥).',
    valeur: 'logique',
    util: [
      'Accrochez une valeur de chaque côté, puis choisissez la comparaison dans la liste du bloc.',
      'Mettez ce bloc dans un bloc « si » ou « répéter tant que ».',
    ],
    savoir: [
      'Avec une mesure qui change un peu tout le temps (température, lumière), préférez < ou > à = : la valeur exacte peut ne jamais être atteinte.',
      'On peut aussi comparer deux textes : « = » vérifie qu\'ils sont identiques.',
    ],
    legende: 'Un visage triste s\'affiche quand la température de la carte dépasse 25 °C, un visage heureux sinon.',
    exemple: [LOOP(SI(B('logic_compare', { OP: 'GT' }, { A: V(B('capteur_temperature')), B: N(25) }), S(ICONE('SAD')), S(ICONE('HAPPY'))), ATT(1))],
  },
  {
    t: 'logic_operation',
    titre: '… et …',
    sert: 'Combine deux conditions : « **et** » renvoie vrai si les **deux** sont vraies ; « **ou** » renvoie vrai si **au moins une** est vraie.',
    valeur: 'logique',
    util: [
      'Accrochez une condition de chaque côté, puis choisissez **et** ou **ou** dans la liste du bloc.',
    ],
    savoir: [
      'Pour combiner plus de deux conditions, mettez un bloc « et » (ou « ou ») dans un autre.',
    ],
    legende: 'Un cœur s\'affiche seulement quand les boutons A et B sont appuyés ensemble.',
    exemple: [LOOP(SI(B('logic_operation', { OP: 'AND' }, { A: V(BOUTON('a')), B: V(BOUTON('b')) }), S(ICONE('HEART')), S(B('effacer_ecran'))))],
  },
  {
    t: 'logic_negate',
    titre: 'non …',
    sert: '**Inverse** une condition : renvoie vrai quand la condition est fausse, et faux quand elle est vraie.',
    valeur: 'logique',
    util: [
      'Accrochez la condition à inverser.',
    ],
    savoir: [
      '« non bouton A appuyé » est vrai tant qu\'on **n\'appuie pas** sur A.',
    ],
    legende: 'Un visage triste s\'affiche tant que le bouton A n\'est pas appuyé, un visage heureux sinon.',
    exemple: [LOOP(SI(B('logic_negate', null, { BOOL: V(BOUTON('a')) }), S(ICONE('SAD')), S(ICONE('HAPPY'))))],
  },
  {
    t: 'logic_boolean',
    titre: 'vrai / faux',
    sert: 'Renvoie la valeur **vrai** ou la valeur **faux**, choisie dans la liste du bloc.',
    valeur: 'logique',
    util: [
      'Rangez-le dans une variable pour retenir un état : allumé ou éteint, partie en cours ou terminée…',
    ],
    savoir: [
      'Avec le bloc « non », on passe facilement d\'un état à l\'autre : « définir allume à non allume ».',
    ],
    legende: 'Le bouton A allume ou éteint le cœur : la variable « allume » passe de vrai à faux, et inversement.',
    exemple: [START(DEF('allume', V(B('logic_boolean', { BOOL: 'TRUE' })))),
      QUAND('lorsque_bouton', { BOUTON: 'a' }, DEF('allume', V(B('logic_negate', null, { BOOL: V(VAR('allume')) })))),
      LOOP(SI(VAR('allume'), S(ICONE('HEART')), S(B('effacer_ecran'))))],
  },
  {
    t: 'math_number',
    titre: '123 (nombre)',
    sert: 'Renvoie le **nombre** écrit dans le bloc.',
    valeur: 'nombre',
    util: [
      'Cliquez dans le bloc pour écrire le nombre.',
    ],
    savoir: [
      'Un nombre à virgule s\'écrit avec un **point** : 2.5.',
      'Un nombre négatif s\'écrit avec le signe moins : -3.',
    ],
    legende: 'Le nombre 42 défile au démarrage.',
    exemple: [START(DEFILE(B('math_number', { NUM: 42 })))],
  },
  {
    t: 'math_constant',
    titre: 'π',
    sert: 'Renvoie une **constante mathématique** : π (pi), e, φ (nombre d\'or), √2, √½ ou ∞ (l\'infini).',
    valeur: 'nombre',
    util: [
      'Choisissez la constante dans la liste du bloc.',
    ],
    savoir: [
      'π vaut environ 3,14 : il sert à calculer le périmètre ou l\'aire d\'un cercle (périmètre = 2 × π × rayon).',
    ],
    legende: 'Au démarrage, la valeur de π défile sur la matrice de LED.',
    exemple: [START(DEFILE(B('math_constant', { CONSTANT: 'PI' })))],
  },
  {
    t: 'math_arithmetic',
    titre: '… + …',
    sert: 'Renvoie le résultat d\'un **calcul** entre deux nombres : addition (+), soustraction (−), multiplication (×), division (÷) ou puissance (^).',
    valeur: 'nombre',
    util: [
      'Accrochez un nombre de chaque côté, puis choisissez l\'opération dans la liste du bloc.',
      'Pour un calcul plus long, mettez un bloc de calcul dans un autre.',
    ],
    savoir: [
      'La division donne un nombre à **virgule** : 7 ÷ 2 = 3.5.',
      'Une division **par 0** arrête le programme avec une erreur.',
      '« ^ » est la puissance : 2 ^ 3 = 2 × 2 × 2 = 8.',
    ],
    legende: 'Au démarrage, le résultat de 3 + 4 (soit 7) défile.',
    exemple: [START(DEFILE(B('math_arithmetic', { OP: 'ADD' }, { A: N(3), B: N(4) })))],
  },
  {
    t: 'math_modulo',
    titre: 'reste de … ÷ …',
    sert: 'Renvoie le **reste** de la division entière d\'un nombre par un autre : le reste de 17 ÷ 5 est 2 (17 = 3 × 5 + 2).',
    valeur: 'nombre',
    util: [
      'Accrochez le nombre à diviser, puis le diviseur.',
    ],
    savoir: [
      'Un nombre est **pair** quand le reste de sa division par 2 vaut **0**.',
      'Le reste revient régulièrement à 0 : pratique pour faire une action tous les 5 tours, par exemple.',
    ],
    legende: 'Au démarrage, le reste de 17 ÷ 5 (soit 2) défile.',
    exemple: [START(DEFILE(B('math_modulo', null, { DIVIDEND: N(17), DIVISOR: N(5) })))],
  },
  {
    t: 'math_constrain',
    titre: 'contraindre … entre … et …',
    sert: 'Renvoie un nombre **ramené entre deux limites** : s\'il est trop petit, il devient la limite basse ; trop grand, la limite haute.',
    valeur: 'nombre',
    util: [
      'Accrochez le nombre, puis la limite basse et la limite haute.',
    ],
    savoir: [
      'Pratique pour éviter qu\'une valeur sorte de ce qu\'un module accepte, par exemple un angle de servomoteur entre 0 et 180.',
    ],
    legende: 'Au démarrage, 150 contraint entre 0 et 100 donne 100, qui s\'affiche.',
    exemple: [START(DEFILE(B('math_constrain', null, { VALUE: N(150), LOW: N(0), HIGH: N(100) })))],
  },
  {
    t: 'math_random_int',
    titre: 'entier aléatoire entre … et …',
    sert: 'Renvoie un **nombre entier au hasard** entre les deux limites choisies.',
    valeur: 'nombre',
    util: [
      'Écrivez la plus petite et la plus grande valeur possibles.',
    ],
    savoir: [
      'Les deux limites **peuvent sortir** : entre 1 et 6, le résultat peut être 1, 2, 3, 4, 5 ou 6, comme un dé.',
      'Un nouveau nombre est tiré à **chaque** passage du programme sur ce bloc.',
    ],
    legende: 'Un nombre au hasard entre 1 et 6 s\'affiche, puis un autre 2 secondes plus tard, sans fin.',
    exempleDe: 'afficher_valeur',
  },
  {
    t: 'text',
    titre: '« … »',
    sert: 'Renvoie le **texte** écrit dans le bloc.',
    valeur: 'texte',
    util: [
      'Cliquez dans le bloc pour écrire le texte.',
    ],
    savoir: [
      'Un texte qui contient des chiffres reste un texte : « 12 » ne se calcule pas comme le nombre 12.',
      'La matrice de LED n\'affiche pas les lettres accentuées.',
    ],
    legende: 'Le texte « Bonjour ! » défile une fois au démarrage.',
    exempleDe: 'faire_defiler',
  },
  {
    t: 'text_join',
    titre: 'créer un texte avec …',
    sert: 'Renvoie un **texte** fait de plusieurs morceaux mis bout à bout : du texte, des nombres, des mesures…',
    valeur: 'texte',
    util: [
      'Accrochez les morceaux dans les cases, dans l\'ordre.',
      'Pour ajouter des cases, cliquez sur la **roue dentée** du bloc.',
    ],
    savoir: [
      'Les morceaux sont collés **sans espace** : ajoutez les espaces dans vos textes (« Temp : » avec un espace à la fin).',
    ],
    legende: 'Au démarrage, la carte fait défiler « Temp : » suivi de la température.',
    exemple: [START(DEFILE(Object.assign(B('text_join', null, { ADD0: T('Temp : '), ADD1: V(B('capteur_temperature')) }), { extraState: { itemCount: 2 } })))],
  },
  {
    t: 'variables_set',
    titre: 'définir … à …',
    sert: '**Range une valeur** dans une variable : un nombre, un texte, une mesure… La variable garde cette valeur jusqu\'au prochain changement.',
    util: [
      'Créez d\'abord la variable avec le bouton « Créer une variable… » de la catégorie « Variables ».',
      'Choisissez la variable dans la liste du bloc, puis accrochez la valeur.',
    ],
    savoir: [
      'Donnez des **noms clairs** à vos variables : « score », « vitesse »… plutôt que « a » ou « b ».',
      'Placez la valeur de départ dans le bloc « au démarrage ».',
    ],
    legende: 'Le compteur part de 0 ; chaque appui sur A lui ajoute 1, et sa valeur s\'affiche.',
    exemple: [START(DEF('compteur', N(0)), AFF(VAR('compteur'))),
      QUAND('lorsque_bouton', { BOUTON: 'a' }, B('math_change', { VAR: { name: 'compteur' } }, { DELTA: N(1) }), AFF(VAR('compteur')))],
  },
  {
    t: 'variables_get',
    titre: '… (variable)',
    sert: 'Renvoie la **valeur rangée** dans la variable.',
    valeur: 'nombre',
    util: [
      'Prenez le bloc de la variable dans la catégorie « Variables », puis placez-le là où la valeur est attendue.',
    ],
    savoir: [
      'Une variable peut contenir un nombre, un texte ou vrai/faux : son type est celui de la dernière valeur rangée.',
      'Une variable lue avant d\'avoir reçu une valeur vaut **nul** (None).',
    ],
    legende: 'Le compteur part de 0 ; chaque appui sur A lui ajoute 1, et sa valeur s\'affiche.',
    exempleDe: 'variables_set',
  },
  {
    t: 'math_change',
    titre: 'incrémenter … de …',
    sert: '**Ajoute** un nombre à la valeur d\'une variable : « incrémenter score de 1 » fait passer score de 4 à 5.',
    util: [
      'Choisissez la variable, puis écrivez le nombre à ajouter.',
    ],
    savoir: [
      'Avec un nombre **négatif**, la variable diminue : « incrémenter vies de -1 ».',
      'La variable doit déjà contenir un nombre : donnez-lui une valeur de départ dans le bloc « au démarrage ».',
    ],
    legende: 'Le compteur part de 0 ; chaque appui sur A lui ajoute 1, et sa valeur s\'affiche.',
    exempleDe: 'variables_set',
  },
  {
    t: 'procedures_defnoreturn',
    titre: 'pour faire quelque chose',
    sert: '**Crée une fonction** : une suite de blocs à laquelle on donne un nom, et que l\'on peut ensuite exécuter d\'un seul bloc, autant de fois que l\'on veut.',
    util: [
      'Cliquez sur « faire quelque chose » pour donner un nom clair à la fonction (« clignoter », « avancer »…).',
      'Placez dans le bloc les blocs que la fonction doit exécuter.',
      'Le bloc qui lance la fonction apparaît alors dans la catégorie « Fonctions ».',
    ],
    savoir: [
      'Le bloc de la fonction se pose **seul** dans l\'espace de travail.',
      'Pour donner des **paramètres** à la fonction, cliquez sur sa roue dentée.',
      'Une fonction évite de recopier plusieurs fois les mêmes blocs : on la corrige à un seul endroit.',
    ],
    legende: 'La fonction « clignoter » fait clignoter le cœur une fois ; elle est lancée trois fois au démarrage.',
    exemple: [B('procedures_defnoreturn', { NAME: 'clignoter' }, { STACK: S(ICONE('HEART'), ATT(0.5), B('effacer_ecran'), ATT(0.5)) }),
      START(APPEL('clignoter'), APPEL('clignoter'), APPEL('clignoter'))],
  },
  {
    t: 'procedures_defreturn',
    titre: 'pour faire quelque chose … retourner …',
    sert: '**Crée une fonction qui renvoie une valeur** : elle fait un calcul et donne le résultat au bloc qui l\'a lancée.',
    util: [
      'Donnez un nom clair à la fonction, puis placez dans le bloc les blocs du calcul.',
      'Accrochez dans « retourner » la valeur à renvoyer.',
      'Pour donner des **paramètres** à la fonction (les valeurs qu\'elle reçoit), cliquez sur sa roue dentée.',
    ],
    savoir: [
      'Le bloc qui lance la fonction est un bloc **rond** : il se place là où une valeur est attendue.',
      'Le bloc « si … retourner » permet de renvoyer une valeur plus tôt.',
    ],
    legende: 'La fonction « limiter » renvoie le nombre reçu, mais jamais plus de 9 : 25 donne 9, qui s\'affiche.',
    exemple: [Object.assign(B('procedures_defreturn', { NAME: 'limiter' }, {
        STACK: { block: Object.assign(B('procedures_ifreturn', null, { CONDITION: V(B('logic_compare', { OP: 'GT' }, { A: V(VAR('x')), B: N(9) })), VALUE: N(9) }), { extraState: '<mutation value="1"></mutation>' }) },
        RETURN: V(VAR('x')) }), { extraState: { params: [{ name: 'x' }] } }),
      START(AFF(Object.assign(B('procedures_callreturn', null, { ARG0: N(25) }), { extraState: { name: 'limiter', params: ['x'] } })))],
  },
  {
    t: 'procedures_callnoreturn',
    titre: 'faire quelque chose',
    sert: '**Lance une fonction** : exécute tous les blocs de la fonction qui porte ce nom.',
    util: [
      'Prenez ce bloc dans la catégorie « Fonctions » : il y apparaît dès qu\'une fonction est créée.',
      'Placez-le à l\'endroit où la fonction doit s\'exécuter.',
    ],
    savoir: [
      'Après la fonction, le programme continue avec le bloc suivant.',
      'Si la fonction a des paramètres, accrochez une valeur dans chaque case du bloc.',
    ],
    legende: 'La fonction « clignoter » fait clignoter le cœur une fois ; elle est lancée trois fois au démarrage.',
    exempleDe: 'procedures_defnoreturn',
  },
  {
    t: 'procedures_callreturn',
    titre: 'faire quelque chose (avec résultat)',
    sert: '**Lance une fonction qui renvoie une valeur**, et renvoie ce résultat.',
    valeur: 'nombre',
    util: [
      'Prenez ce bloc dans la catégorie « Fonctions », puis placez-le là où une valeur est attendue.',
      'Si la fonction a des paramètres, accrochez une valeur dans chaque case du bloc.',
    ],
    savoir: [
      'Le type du résultat dépend de ce que la fonction renvoie : un nombre, un texte…',
    ],
    legende: 'La fonction « limiter » renvoie le nombre reçu, mais jamais plus de 9 : 25 donne 9, qui s\'affiche.',
    exempleDe: 'procedures_defreturn',
  },
  {
    t: 'lists_create_with',
    titre: 'créer une liste avec …',
    sert: 'Renvoie une **liste** : plusieurs valeurs (textes, nombres…) rangées dans l\'ordre, sous un seul nom de variable.',
    valeur: 'liste',
    util: [
      'Accrochez une valeur dans chaque case, puis rangez la liste dans une variable avec le bloc « définir … à ».',
      'Pour ajouter ou retirer des cases, cliquez sur la **roue dentée** du bloc. Sans aucune case, le bloc crée une **liste vide**.',
    ],
    savoir: [
      'Les éléments sont numérotés à partir de **1** : le premier élément porte le n° 1.',
      'Une liste peut mélanger textes et nombres, mais il est plus clair de n\'y ranger qu\'une sorte de valeur.',
    ],
    legende: 'Au démarrage, trois prénoms sont rangés dans la liste « prenoms » ; à chaque secousse, un prénom tiré au hasard défile.',
    exemple: [START(DEF('prenoms', LISTE(T('Léa'), T('Sam'), T('Noé')))),
      QUAND('lorsque_geste', { GESTE: 'shake' }, DEFILE(OBTENIR(VAR('prenoms'), 'RANDOM')))],
  },
  {
    t: 'lists_repeat',
    titre: 'créer une liste avec l\'élément … répété … fois',
    sert: 'Renvoie une **liste** qui contient plusieurs fois la même valeur : par exemple 5 scores qui valent tous 0.',
    valeur: 'liste',
    util: [
      'Accrochez la valeur dans la première case et le nombre d\'éléments dans la seconde.',
      'Rangez la liste dans une variable avec le bloc « définir … à ».',
    ],
    savoir: [
      'Pratique pour **préparer** une liste de départ, que l\'on modifie ensuite avec le bloc « dans la liste … mettre n° … comme … ».',
    ],
    legende: 'Au démarrage, la liste « scores » reçoit cinq fois le nombre 0, puis elle défile : [0, 0, 0, 0, 0].',
    exemple: [START(DEF('scores', V(B('lists_repeat', null, { ITEM: N(0), NUM: N(5) }))), DEFILE(VAR('scores')))],
  },
  {
    t: 'lists_length',
    titre: 'longueur de …',
    sert: 'Renvoie le **nombre d\'éléments** de la liste (ou le nombre de caractères d\'un texte).',
    valeur: 'nombre',
    util: [
      'Accrochez la variable de la liste dans la case du bloc.',
    ],
    savoir: [
      'Une liste vide a une longueur de **0**.',
      'Le dernier élément porte le numéro égal à la longueur de la liste.',
    ],
    legende: 'Au démarrage, la liste « prenoms » reçoit trois prénoms, puis la carte affiche sa longueur : 3.',
    exemple: [START(DEF('prenoms', LISTE(T('Léa'), T('Sam'), T('Noé'))), AFF(B('lists_length', null, { VALUE: V(VAR('prenoms')) })))],
  },
  {
    t: 'lists_isEmpty',
    titre: '… est vide',
    sert: 'Renvoie **vrai** si la liste ne contient aucun élément, **faux** sinon.',
    valeur: 'logique',
    util: [
      'Accrochez la variable de la liste dans la case, puis placez le bloc dans un bloc « si ».',
    ],
    savoir: [
      'Utile avant de prendre un élément : demander un élément à une liste vide **arrête le programme** avec une erreur.',
    ],
    legende: 'Au démarrage, la liste « courses » est vide : la carte affiche le visage triste.',
    exemple: [START(DEF('courses', V(Object.assign(B('lists_create_with'), { extraState: { itemCount: 0 } }))),
      SI(B('lists_isEmpty', null, { VALUE: V(VAR('courses')) }), S(ICONE('SAD')), S(ICONE('HAPPY'))))],
  },
  {
    t: 'lists_indexOf',
    titre: 'dans la liste … trouver la première occurrence de l\'élément …',
    sert: 'Renvoie le **numéro** (la position) d\'un élément dans la liste.',
    valeur: 'nombre',
    util: [
      'Accrochez la liste dans la première case et l\'élément cherché dans la seconde.',
      'Choisissez **première** ou **dernière** occurrence quand l\'élément peut être présent plusieurs fois.',
    ],
    savoir: [
      'Si l\'élément n\'est pas dans la liste, le bloc renvoie **0**.',
      'Les textes doivent être identiques, majuscules et accents compris : « sam » n\'est pas « Sam ».',
    ],
    legende: 'Au démarrage, la carte cherche « Sam » dans la liste « prenoms » et affiche sa position : 2.',
    exemple: [START(DEF('prenoms', LISTE(T('Léa'), T('Sam'), T('Noé'))),
      AFF(B('lists_indexOf', { END: 'FIRST' }, { VALUE: V(VAR('prenoms')), FIND: T('Sam') })))],
  },
  {
    t: 'lists_getIndex',
    titre: 'dans la liste … obtenir n° …',
    sert: 'Renvoie **un élément** de la liste : le n° choisi, le premier, le dernier ou un élément **au hasard**.',
    util: [
      'Accrochez la liste dans la première case, puis choisissez dans le menu quel élément prendre.',
      'Avec « n° », écrivez le numéro de l\'élément (1 pour le premier).',
      'Le menu « obtenir » propose aussi « obtenir et supprimer » et « supprimer » : l\'élément est alors retiré de la liste.',
    ],
    savoir: [
      'Un numéro plus grand que la longueur de la liste **arrête le programme** avec une erreur : vérifiez avec le bloc « longueur de … ».',
    ],
    legende: 'Le bouton A fait défiler le premier prénom de la liste (Léa), le bouton B le dernier (Noé).',
    exemple: [START(DEF('prenoms', LISTE(T('Léa'), T('Sam'), T('Noé')))),
      QUAND('lorsque_bouton', { BOUTON: 'a' }, DEFILE(OBTENIR(VAR('prenoms'), 'FROM_START', 1))),
      QUAND('lorsque_bouton', { BOUTON: 'b' }, DEFILE(OBTENIR(VAR('prenoms'), 'LAST')))],
  },
  {
    t: 'lists_setIndex',
    titre: 'dans la liste … mettre n° … comme …',
    sert: '**Remplace** un élément de la liste par une nouvelle valeur (ou l\'**insère** à cette place).',
    util: [
      'Accrochez la liste, choisissez quel élément changer (n°, premier, dernier, au hasard), puis accrochez la nouvelle valeur.',
      'Avec « insérer en », l\'élément s\'ajoute à cette place et la liste s\'allonge d\'un élément.',
    ],
    savoir: [
      'Avec « mettre », la longueur de la liste **ne change pas** : l\'ancien élément est perdu.',
    ],
    legende: 'Un appui sur A remplace le prénom n° 2 (Sam) par « Max », puis la liste défile : [\'Léa\', \'Max\', \'Noé\'].',
    exemple: [START(DEF('prenoms', LISTE(T('Léa'), T('Sam'), T('Noé')))),
      QUAND('lorsque_bouton', { BOUTON: 'a' },
        B('lists_setIndex', { MODE: 'SET', WHERE: 'FROM_START' }, { LIST: V(VAR('prenoms')), AT: N(2), TO: T('Max') }),
        DEFILE(VAR('prenoms')))],
  },
  {
    t: 'lists_getSublist',
    titre: 'dans la liste … obtenir la sous-liste depuis le n° … jusqu\'au n° …',
    sert: 'Renvoie une **nouvelle liste** faite d\'un morceau de la liste : les éléments entre deux numéros, ces deux numéros compris.',
    valeur: 'liste',
    util: [
      'Accrochez la liste, puis choisissez le début et la fin du morceau (n°, depuis la fin, premier, dernier).',
    ],
    savoir: [
      'La liste de départ **ne change pas** : le morceau est une copie.',
    ],
    legende: 'Au démarrage, la carte fait défiler les éléments n° 2 à n° 4 de la liste [1, 2, 3, 4, 5] : [2, 3, 4].',
    exemple: [START(DEF('nombres', LISTE(N(1), N(2), N(3), N(4), N(5))),
      DEFILE(B('lists_getSublist', { WHERE1: 'FROM_START', WHERE2: 'FROM_START' }, { LIST: V(VAR('nombres')), AT1: N(2), AT2: N(4) })))],
  },
  {
    t: 'grove_led_etat',
    titre: '[LED] contrôler la LED à … sur la broche …',
    sert: 'Allume ou éteint le **module LED Grove** branché sur une broche de la carte.',
    util: [
      'Choisissez **HAUT (1)** pour allumer la LED, **BAS (0)** pour l\'éteindre.',
      'Choisissez la broche où le câble du module est branché (P0, P1, P2…).',
    ],
    savoir: [
      'C\'est **tout ou rien** : pour régler la luminosité, utilisez le bloc « [LED] régler la luminosité à … ».',
      'Sur la Grove Shield, le port **P0/P14** correspond à la broche P0, le port **P1/P15** à P1, le port **P2/P16** à P2.',
      'La LED reste dans son état jusqu\'au prochain bloc qui la commande.',
    ],
    legende: 'La LED branchée sur P0 s\'allume une seconde, puis s\'éteint une seconde, sans fin.',
  },
  {
    t: 'grove_led_luminosite',
    titre: '[LED] régler la luminosité à … sur la broche …',
    sert: 'Règle la **luminosité** du module LED Grove branché sur une broche, de **0** (éteinte) à **1023** (au maximum).',
    util: [
      'Écrivez le niveau, ou mettez-y un bloc qui renvoie un nombre (une mesure de potentiomètre, par exemple).',
      'Choisissez la broche du module.',
    ],
    savoir: [
      'Un niveau plus petit que 0 ou plus grand que 1023 est ramené à 0 ou à 1023.',
      'La LED clignote en réalité très vite : l\'œil voit une lumière plus ou moins forte.',
      'Pour seulement allumer ou éteindre, le bloc « [LED] contrôler la LED à … » suffit.',
    ],
    legende: 'La LED branchée sur P0 est réglée à la moitié de sa luminosité (512 sur 1023).',
  },
  {
    t: 'grove_ruban_definir',
    titre: 'définir le ruban RGB sur … avec … LED(s)',
    sert: 'Indique sur quelle broche le **ruban de LED RGB** Grove est branché, et **combien de LED** il compte.',
    util: [
      'Placez ce bloc dans le bloc « au démarrage », avant les autres blocs du ruban.',
      'Choisissez la broche, puis écrivez le nombre de LED, de **1 à 64**.',
    ],
    savoir: [
      'Sans le bloc « définir le ruban RGB sur … », le ruban est pris sur la broche **P1** avec **16 LED**.',
      'Indiquez le **vrai nombre** de LED : sinon une partie du ruban reste éteinte, ou un numéro de LED trop grand provoque une erreur.',
    ],
    legende: 'Un ruban de 16 LED est défini sur P0, sa luminosité est réglée à 50 %, puis il s\'allume en rouge.',
  },
  {
    t: 'grove_ruban_couleur',
    titre: 'colorer tout le ruban en …',
    sert: 'Allume **toutes les LED** du ruban RGB dans la **couleur** choisie.',
    util: [
      'Choisissez la couleur dans la liste du bloc.',
    ],
    savoir: [
      'La couleur tient compte de la luminosité réglée avec le bloc « luminosité du ruban à … % ».',
      'Sans le bloc « définir le ruban RGB sur … », le ruban est pris sur la broche **P1** avec **16 LED**.',
    ],
    legende: 'Tout le ruban s\'allume en rouge deux secondes, puis s\'éteint.',
  },
  {
    t: 'grove_ruban_effacer',
    titre: 'éteindre le ruban',
    sert: '**Éteint toutes les LED** du ruban RGB.',
    util: [
      'Placez-le où le ruban doit s\'éteindre.',
    ],
    savoir: [
      'Pour éteindre une seule LED, utilisez le bloc « éteindre la LED n° … ».',
    ],
    legende: 'Tout le ruban s\'allume en rouge deux secondes, puis s\'éteint.',
  },
  {
    t: 'grove_ruban_couleur_index',
    titre: 'colorer la LED n° … en …',
    sert: 'Allume **une seule LED** du ruban RGB dans la **couleur** choisie, sans toucher aux autres.',
    util: [
      'Écrivez le numéro de la LED, ou mettez-y une variable (pour faire avancer une lumière, par exemple).',
      'Choisissez la couleur dans la liste du bloc.',
    ],
    savoir: [
      'Les LED sont numérotées **à partir de 0** : avec 16 LED, de 0 à 15. Sur la carte, un numéro trop grand **arrête le programme** avec une erreur ; le simulateur, lui, l\'ignore.',
    ],
    legende: 'La LED n° 0 s\'allume en vert et la LED n° 1 en bleu.',
  },
  {
    t: 'grove_ruban_effacer_index',
    titre: 'éteindre la LED n° …',
    sert: '**Éteint une seule LED** du ruban RGB, sans toucher aux autres.',
    util: [
      'Écrivez le numéro de la LED à éteindre.',
    ],
    savoir: [
      'Les LED sont numérotées **à partir de 0** : avec 16 LED, de 0 à 15. Sur la carte, un numéro trop grand **arrête le programme** avec une erreur ; le simulateur, lui, l\'ignore.',
    ],
    legende: 'Tout le ruban s\'allume en rouge, puis la LED n° 0 s\'éteint deux secondes plus tard.',
  },
  {
    t: 'grove_ruban_perso',
    titre: 'colorer tout le ruban en R … V … B …',
    sert: 'Allume **toutes les LED** du ruban dans une couleur que vous composez avec du **rouge (R)**, du **vert (V)** et du **bleu (B)**.',
    util: [
      'Écrivez la quantité de rouge, de vert et de bleu, chacune de **0 à 255** (0, 0, 0 = éteint ; 255, 255, 255 = blanc).',
    ],
    savoir: [
      'Mélanger les couleurs : rouge + vert = jaune, rouge + bleu = violet, vert + bleu = cyan.',
      'La couleur tient compte de la luminosité réglée avec le bloc « luminosité du ruban à … % ».',
    ],
    legende: 'Rouge 255, vert 128, bleu 0 : le ruban s\'allume en orange.',
  },
  {
    t: 'grove_ruban_perso_index',
    titre: 'colorer la LED n° … en R … V … B …',
    sert: 'Allume **une seule LED** du ruban dans une couleur que vous composez avec du **rouge (R)**, du **vert (V)** et du **bleu (B)**.',
    util: [
      'Écrivez le numéro de la LED, puis la quantité de rouge, de vert et de bleu, chacune de **0 à 255**.',
    ],
    savoir: [
      'Les LED sont numérotées **à partir de 0** : avec 16 LED, de 0 à 15. Sur la carte, un numéro trop grand **arrête le programme** avec une erreur ; le simulateur, lui, l\'ignore.',
    ],
    legende: 'La LED n° 0 prend une couleur violette (rouge 255, vert 0, bleu 128).',
  },
  {
    t: 'grove_ruban_luminosite',
    titre: 'luminosité du ruban à … %',
    sert: 'Règle la **luminosité** des couleurs du ruban RGB, de **0 %** (éteint) à **100 %** (au maximum).',
    util: [
      'Placez ce bloc **avant** les blocs qui colorent le ruban.',
    ],
    savoir: [
      'La luminosité s\'applique aux couleurs envoyées **ensuite** : les LED déjà allumées ne changent pas tant qu\'on ne les recolore pas.',
      'Une luminosité réduite fatigue moins les yeux et consomme moins d\'énergie.',
    ],
    legende: 'Un ruban de 16 LED est défini sur P0, sa luminosité est réglée à 50 %, puis il s\'allume en rouge.',
  },
  {
    t: 'grove_4d_definir',
    titre: 'définir l\'afficheur 4 digits : CLK … DIO …',
    sert: 'Indique sur quelles broches est branché l\'**afficheur à 4 chiffres** Grove : **CLK** (horloge) et **DIO** (données).',
    util: [
      'Placez ce bloc dans le bloc « au démarrage », avant les autres blocs de l\'afficheur.',
      'Choisissez les deux broches : celles du port Grove où l\'afficheur est branché.',
    ],
    savoir: [
      'Ce bloc est **facultatif** : sans lui, l\'afficheur est pris avec **CLK sur P0** et **DIO sur P1**.',
    ],
    legende: 'L\'afficheur est déclaré (CLK sur P0, DIO sur P1), sa luminosité est réglée à 3, puis 1234 s\'affiche.',
  },
  {
    t: 'grove_4d_nombre',
    titre: 'afficher le nombre …',
    sert: 'Affiche un **nombre entier** sur l\'afficheur à 4 chiffres.',
    util: [
      'Écrivez le nombre, ou mettez-y un bloc qui renvoie un nombre (une mesure, un compteur…).',
    ],
    savoir: [
      'Les **4 chiffres** sont toujours écrits : 42 s\'affiche **0042**.',
      'Un nombre à virgule perd sa partie décimale (23.7 s\'affiche 0023) ; au-delà de 9999, seuls les 4 derniers chiffres restent.',
      'Un nombre négatif affiche un signe « - » à la place du premier chiffre.',
    ],
    legende: 'Le nombre 1234 s\'affiche sur l\'afficheur à 4 chiffres.',
  },
  {
    t: 'grove_4d_chiffre',
    titre: 'afficher le chiffre … à la position …',
    sert: 'Affiche **un seul chiffre** à la position choisie de l\'afficheur à 4 chiffres, sans toucher aux autres.',
    util: [
      'Écrivez le chiffre, de **0 à 9**, puis la position, de **0 à 3** (de gauche à droite).',
    ],
    savoir: [
      'Une valeur hors de 0 à 9 **éteint** cette position.',
      'Une position hors de 0 à 3 est ramenée à 0 ou à 3.',
    ],
    legende: 'Le chiffre 7 s\'affiche à la position 2 (les positions vont de 0 à 3).',
  },
  {
    t: 'grove_4d_points',
    titre: '… les deux points',
    sert: '**Allume** ou **éteint** les deux points au milieu de l\'afficheur à 4 chiffres, par exemple pour écrire une heure (12:34).',
    util: [
      'Choisissez **allumer** ou **éteindre**.',
    ],
    savoir: [
      'Les deux points restent dans leur état quand on affiche un autre nombre.',
    ],
    legende: 'Le nombre 1234 s\'affiche avec les deux points allumés : 12:34.',
  },
  {
    t: 'grove_4d_luminosite',
    titre: 'luminosité de l\'afficheur à …',
    sert: 'Règle la **luminosité** de l\'afficheur à 4 chiffres, de **0** (la plus faible) à **7** (la plus forte).',
    util: [
      'Placez ce bloc dans le bloc « au démarrage », ou changez la luminosité selon la lumière de la salle.',
    ],
    savoir: [
      'Avec 0, l\'afficheur reste allumé, mais très faiblement : pour l\'éteindre, utilisez le bloc « effacer l\'afficheur ».',
      'Une valeur hors de 0 à 7 est ramenée à 0 ou à 7.',
    ],
    legende: 'L\'afficheur est déclaré (CLK sur P0, DIO sur P1), sa luminosité est réglée à 3, puis 1234 s\'affiche.',
  },
  {
    t: 'grove_4d_effacer',
    titre: 'effacer l\'afficheur',
    sert: '**Éteint tous les chiffres** de l\'afficheur à 4 chiffres.',
    util: [
      'Placez-le où l\'afficheur doit s\'éteindre.',
    ],
    savoir: [
      'Sans le bloc « définir l\'afficheur 4 digits », l\'afficheur est pris avec **CLK sur P0** et **DIO sur P1**.',
    ],
    legende: 'Le nombre 1234 reste affiché deux secondes, puis disparaît.',
  },
  {
    t: 'grove_ultrason_cm',
    titre: 'distance (cm) sur …',
    sert: 'Renvoie la **distance** entre le capteur à ultrasons Grove et l\'obstacle le plus proche, en **centimètres**.',
    valeur: 'nombre',
    util: [
      'Choisissez la broche du capteur.',
      'Affichez la valeur, ou comparez-la à un nombre dans un bloc « si » (par exemple pour réagir quand quelque chose s\'approche).',
    ],
    savoir: [
      'Le capteur Grove à ultrasons n\'utilise **qu\'une broche** : celle choisie dans le bloc.',
      'Il renvoie **0** quand l\'écho ne revient pas à temps (obstacle trop loin, ou surface qui absorbe le son).',
      'Dans le simulateur, réglez la distance avec le curseur du tableau « Périphériques ».',
    ],
    legende: 'La distance mesurée par le capteur branché sur P0 s\'affiche chaque seconde.',
  },
  {
    t: 'grove_ultrason_pouces',
    titre: 'distance (pouces) sur …',
    sert: 'Renvoie la **distance** entre le capteur à ultrasons Grove et l\'obstacle le plus proche, en **pouces** (1 pouce = 2,54 cm).',
    valeur: 'nombre',
    util: [
      'Choisissez la broche du capteur.',
    ],
    savoir: [
      'En France, on mesure plutôt en centimètres : utilisez de préférence le bloc « distance (cm) sur … ».',
      'Le capteur Grove à ultrasons n\'utilise **qu\'une broche** : celle choisie dans le bloc.',
      'Il renvoie **0** quand l\'écho ne revient pas à temps.',
    ],
    legende: 'La distance mesurée par le capteur branché sur P0 s\'affiche chaque seconde.',
  },
  {
    t: 'grove_joystick_valeur',
    titre: 'valeur du joystick sur …',
    sert: 'Renvoie la **position d\'un axe** du joystick Grove, de **0 à 1023** : environ 512 quand le manche est au repos.',
    valeur: 'nombre',
    util: [
      'Choisissez la broche de l\'axe à lire : chaque axe (X ou Y) a sa propre broche.',
    ],
    savoir: [
      'Le joystick se branche sur des entrées analogiques : **P0, P1 ou P2**.',
      'Un appui sur le manche fait tomber l\'axe X presque à 0.',
      'Dans le simulateur, poussez le manche dessiné dans le montage, ou utilisez les curseurs du tableau « Périphériques ».',
    ],
    legende: 'La valeur de l\'axe X (broche P0) s\'affiche chaque seconde.',
  },
  {
    t: 'grove_joystick_direction',
    titre: 'joystick X … Y … vers …',
    sert: 'Renvoie **vrai** quand le joystick est poussé dans la **direction** choisie (haut, bas, gauche, droite), ou quand il est **au centre**.',
    valeur: 'logique',
    util: [
      'Choisissez les broches des axes **X** et **Y**, puis la direction.',
      'Mettez ce bloc dans un bloc « si », dans le bloc « répéter indéfiniment ».',
    ],
    savoir: [
      'Le joystick compte comme poussé quand l\'axe passe **sous 350** ou **au-dessus de 700** (sur 1023).',
      'Pour une commande plus fine, lisez la valeur exacte avec le bloc « valeur du joystick sur … ».',
    ],
    legende: 'Un visage heureux s\'affiche quand le joystick (axes sur P0 et P1) est poussé vers le haut.',
  },
  {
    t: 'grove_joystick_bouton',
    titre: 'bouton du joystick sur … pressé',
    sert: 'Renvoie **vrai** quand on **appuie sur le manche** du joystick Grove, **faux** sinon.',
    valeur: 'logique',
    util: [
      'Choisissez la broche de l\'axe **X** du joystick.',
      'Mettez ce bloc dans un bloc « si ».',
    ],
    savoir: [
      'L\'appui est reconnu parce qu\'il fait tomber l\'axe X **sous 250** : pousser le manche tout à gauche peut donner le même résultat.',
    ],
    legende: 'Un cœur s\'affiche quand on appuie sur le manche du joystick.',
  },
  {
    t: 'grove_potentiometre',
    titre: 'potentiomètre sur … en …',
    sert: 'Renvoie la position du bouton du **potentiomètre Grove** (bouton que l\'on tourne).',
    valeur: 'nombre',
    util: [
      'Choisissez la broche du module : **P0, P1 ou P2** (les entrées analogiques).',
      'Choisissez l\'unité : la **valeur brute** de 0 à 1023, l\'**angle** de 0 à 300° (la course du bouton) ou le **pourcentage** de 0 à 100 %.',
    ],
    savoir: [
      'Seules les broches **P0, P1 et P2** savent lire une valeur entre 0 et 1023.',
      'Dans le simulateur, tournez le bouton dessiné dans le montage, ou le curseur « Potentiomètre » du tableau « Périphériques ».',
    ],
    legende: 'L\'angle du potentiomètre branché sur P0 s\'affiche sur la matrice de LED, puis la mesure recommence.',
  },
  {
    t: 'grove_bouton_appuye',
    titre: 'bouton poussoir sur … appuyé',
    sert: 'Renvoie **vrai** tant que le bouton poussoir Grove est enfoncé, **faux** sinon.',
    valeur: 'logique',
    util: [
      'Choisissez la broche du bouton.',
      'Mettez ce bloc dans un bloc « si », dans le bloc « répéter indéfiniment ».',
    ],
    savoir: [
      'Pour réagir **une fois par appui**, utilisez plutôt le bloc « lorsque le bouton poussoir sur … est appuyé ».',
      'Dans le simulateur, maintenez le clic sur le bouton dessiné dans le montage.',
    ],
    legende: 'Un cœur s\'affiche tant que le bouton poussoir (P0) est enfoncé.',
  },
  {
    t: 'grove_bouton_lorsque',
    titre: 'lorsque le bouton poussoir sur … est appuyé',
    sert: 'Exécute les blocs placés à l\'intérieur **à chaque appui** sur le bouton poussoir Grove.',
    util: [
      'Choisissez la broche du bouton.',
      'Posez ce bloc seul dans l\'espace de travail : il ne s\'accroche à aucun autre bloc.',
    ],
    savoir: [
      'Un appui ne déclenche le bloc **qu\'une fois**, même si le bouton reste enfoncé.',
      'Le bouton est surveillé à chaque tour de la boucle principale du programme.',
      'Dans le simulateur, cliquez sur le bouton dessiné dans le montage.',
    ],
    legende: 'Chaque appui sur le bouton poussoir (P0) ajoute 1 au compteur, qui s\'affiche.',
  },
  {
    t: 'grove_lumiere',
    titre: 'luminosité sur … en …',
    sert: 'Renvoie la **lumière** reçue par le capteur de lumière Grove : plus il y a de lumière, plus la valeur est grande.',
    valeur: 'nombre',
    util: [
      'Choisissez la broche du capteur : **P0, P1 ou P2** (entrées analogiques).',
      'Choisissez l\'unité : la **valeur** de 0 à 1023, ou le **pourcentage** de 0 à 100 %.',
    ],
    savoir: [
      'C\'est une mesure **relative** : elle sert à comparer (plus clair, plus sombre), pas à mesurer la lumière en lux.',
      'Dans le simulateur, réglez la lumière avec le curseur « Lumière » du tableau « Périphériques ».',
    ],
    legende: 'La lumière mesurée sur P1, en pourcentage, s\'affiche chaque seconde.',
  },
  {
    t: 'grove_pir',
    titre: 'mouvement détecté sur …',
    sert: 'Renvoie **vrai** quand le **détecteur de mouvement Grove** (capteur PIR) voit bouger une personne ou un animal devant lui, **faux** sinon.',
    valeur: 'logique',
    util: [
      'Choisissez la broche où le détecteur est branché.',
      'Mettez ce bloc directement dans un bloc « si ».',
    ],
    savoir: [
      'Il sent la **chaleur d\'un corps qui bouge** : un objet froid qui bouge ne le déclenche pas.',
      'Après un mouvement, il reste à **vrai** quelques secondes.',
      'Dans le simulateur, cliquez sur la lentille blanche du détecteur dans le montage, ou cochez « mouvement détecté » dans le tableau « Périphériques ».',
    ],
    legende: 'Le buzzer branché sur P1 bipe quand le détecteur de mouvement branché sur P0 voit bouger.',
  },
  {
    t: 'grove_buzzer_etat',
    titre: 'buzzer sur … …',
    sert: 'Fait **sonner** le buzzer Grove (**marche**) ou le fait **taire** (**arrêt**).',
    util: [
      'Choisissez la broche du buzzer, puis **marche** ou **arrêt**.',
    ],
    savoir: [
      'En marche, le buzzer **sonne sans s\'arrêter** jusqu\'au bloc « buzzer sur … arrêt ».',
      'Le buzzer Grove fait toujours le **même son** : pour jouer des notes, il faut un haut-parleur (blocs de la catégorie « Actionneurs (Audio) »).',
    ],
    legende: 'Le buzzer branché sur P0 sonne une seconde, se tait une seconde, et ainsi de suite.',
  },
  {
    t: 'grove_buzzer_bip',
    titre: 'bip du buzzer sur … pendant … ms',
    sert: 'Fait **sonner** le buzzer Grove pendant la **durée** choisie, puis l\'arrête.',
    util: [
      'Choisissez la broche du buzzer, puis écrivez la durée en **millisecondes** (1000 ms = 1 seconde).',
    ],
    savoir: [
      'Le programme **attend la fin du bip** avant de passer au bloc suivant.',
    ],
    legende: 'Le buzzer branché sur P1 bipe quand le détecteur de mouvement branché sur P0 voit bouger.',
  },
  {
    t: 'grove_mp3_ordre',
    titre: 'lecteur MP3 sur … : Lecture / Pause, Stop, Suivant…',
    sert: 'Commande le **lecteur MP3 Grove (v3.0)** : mettre en pause ou relancer, arrêter, passer au morceau suivant ou précédent, monter ou baisser le volume.',
    util: [
      '« Lecture / Pause » est une **bascule** : le même ordre met en pause si ça joue, et relance si c\'est en pause.',
      '« Volume + » et « Volume − » changent le volume de 2 crans (sur 31).',
    ],
    savoir: [
      'Avec un bouton, utilisez le bloc « lorsque le bouton … est appuyé » : l\'ordre part une seule fois par appui. Dans « répéter indéfiniment », il partirait plusieurs fois pendant l\'appui.',
      'Le volume de départ supposé est 20 : réglez-le d\'abord avec le bloc « régler le volume à … » pour que « Volume + » et « Volume − » partent de la bonne valeur.',
      'Il faut au moins 0,1 seconde entre deux ordres : le bloc attend tout seul si besoin.',
    ],
    legende: 'La piste 1 démarre au lancement. Le bouton A met en pause ou relance, le bouton B passe au morceau suivant.',
    exemple: [START(B('grove_mp3_piste', { PORT: 'pin1, pin15' }, { PISTE: N(1) })),
              QUAND('lorsque_bouton', { BOUTON: 'a' }, B('grove_mp3_ordre', { PORT: 'pin1, pin15', ORDRE: 'lecture_pause' })),
              QUAND('lorsque_bouton', { BOUTON: 'b' }, B('grove_mp3_ordre', { PORT: 'pin1, pin15', ORDRE: 'suivant' }))],
  },
  {
    t: 'grove_mp3_piste',
    titre: 'lecteur MP3 sur … : jouer la piste n° …',
    sert: 'Fait jouer au **lecteur MP3 Grove (v3.0)** un morceau de sa carte microSD : la piste 1 est le premier fichier MP3 copié sur la carte, la piste 2 le deuxième, etc.',
    util: [
      'Copiez les fichiers MP3 **directement à la racine** de la carte microSD (pas dans un dossier), dans l\'ordre voulu. Glissez la carte au dos du module.',
      'Branchez le module sur un port Grove de la carte (P0/P14, P1/P15 ou P2/P16) et choisissez ce port dans le bloc. Branchez un haut-parleur (prise SPK) ou un casque (prise PHONE).',
    ],
    savoir: [
      'Le numéro suit l\'**ordre de copie** des fichiers sur la carte, pas leur nom : copiez-les un par un, dans l\'ordre.',
      'La carte doit être formatée en **FAT16 ou FAT32** (32 Go au plus).',
      'Pendant l\'envoi d\'un ordre (quelques millisecondes), la liaison USB est prêtée au module : la console continue de fonctionner, mais le module ne peut pas renvoyer d\'information (piste en cours, volume).',
      'Dans le simulateur, les pistes **1 à 6** sont six courtes mélodies libres de droits (Au clair de la lune, Frère Jacques, Ode à la joie…) : on les entend, et le panneau « Périphériques » montre la piste, son titre, l\'état (lecture, pause, arrêt), le volume et le mode.',
    ],
    legende: 'Au démarrage, le volume est réglé à 20, puis la piste 1 de la carte microSD est jouée.',
    exemple: [START(B('grove_mp3_volume', { PORT: 'pin1, pin15' }, { VOLUME: N(20) }),
                    B('grove_mp3_piste', { PORT: 'pin1, pin15' }, { PISTE: N(1) }))],
  },
  {
    t: 'grove_mp3_volume',
    titre: 'lecteur MP3 sur … : régler le volume à … (0 à 31)',
    sert: 'Règle le **volume** du lecteur MP3 Grove (v3.0), de **0** (muet) à **31** (le plus fort).',
    util: [
      'Placez-le dans « au démarrage », avant de jouer une piste, pour partir d\'un volume connu.',
      'Accrochez un nombre, ou une valeur qui change : par exemple un potentiomètre transformé en nombre de 0 à 31.',
    ],
    savoir: [
      'Une valeur plus petite que 0 devient 0, une valeur plus grande que 31 devient 31.',
    ],
    legende: 'Le volume est réglé à 10, la piste 2 est jouée, puis le volume monte à 25 au bout de 5 secondes.',
    exemple: [START(B('grove_mp3_volume', { PORT: 'pin1, pin15' }, { VOLUME: N(10) }),
                    B('grove_mp3_piste', { PORT: 'pin1, pin15' }, { PISTE: N(2) }), ATT(5),
                    B('grove_mp3_volume', { PORT: 'pin1, pin15' }, { VOLUME: N(25) }))],
  },
  {
    t: 'grove_mp3_mode',
    titre: 'lecteur MP3 sur … : mode de lecture …',
    sert: 'Choisit ce que fait le lecteur MP3 Grove (v3.0) **à la fin d\'une piste** : s\'arrêter (**une fois**), **répéter la piste**, **tout répéter** (toutes les pistes en boucle) ou jouer les pistes au hasard (**aléatoire**).',
    util: [
      'Placez-le dans « au démarrage », avant de jouer une piste.',
    ],
    savoir: [
      '« tout répéter » est pratique pour une musique de fond ; « répéter la piste » pour un son d\'alarme qui tourne en boucle.',
    ],
    legende: 'Au démarrage, le lecteur passe en « tout répéter », puis joue la piste 1 : toutes les pistes s\'enchaînent sans fin.',
    exemple: [START(B('grove_mp3_mode', { PORT: 'pin1, pin15', MODE: '2' }),
                    B('grove_mp3_piste', { PORT: 'pin1, pin15' }, { PISTE: N(1) }))],
  },
  {
    t: 'grove_relais',
    titre: 'relais sur … …',
    sert: 'Commande le **relais Grove** : un interrupteur commandé par la carte, qui allume ou éteint un **autre circuit** (lampe, moteur, pompe…).',
    util: [
      'Choisissez la broche du relais.',
      'Choisissez **fermé (marche)** pour faire fonctionner l\'appareil, **ouvert (arrêt)** pour l\'arrêter.',
    ],
    savoir: [
      'Le relais reste dans son état jusqu\'au prochain bloc qui le commande.',
      'L\'appareil commandé a **sa propre alimentation**, séparée de la carte : le relais ne fait que fermer ou ouvrir son circuit. Ne branchez jamais le secteur sans l\'aide d\'un adulte qualifié.',
      'Dans le simulateur, le contact dessiné se ferme ou s\'ouvre.',
    ],
    legende: 'Le relais branché sur P0 allume la lampe deux secondes, puis l\'éteint deux secondes, sans fin.',
  },
  {
    t: 'grove_oled_init',
    titre: 'initialiser l\'écran OLED 0,96"',
    sert: 'Prépare le petit **écran OLED Grove** de 0,96 pouce : 8 lignes de 21 caractères.',
    util: [
      'Placez ce bloc dans le bloc « au démarrage », avant les autres blocs de l\'écran.',
    ],
    savoir: [
      'Ce bloc est **facultatif** : L\'écran se branche sur un port **I2C** ; il est préparé tout seul à sa première utilisation.',
    ],
    legende: 'L\'écran OLED affiche deux lignes, attend deux secondes, puis s\'efface.',
  },
  {
    t: 'grove_oled_texte',
    titre: 'OLED : afficher … en colonne … ligne …',
    sert: 'Écrit un **texte** ou un **nombre** sur l\'écran OLED, à partir de la position choisie.',
    util: [
      'Écrivez le texte, ou mettez-y un bloc qui renvoie une valeur.',
      'Choisissez la **colonne**, de **0 à 20**, et la **ligne**, de **0 à 7** (0 = en haut).',
    ],
    savoir: [
      'Ce qui dépasse la fin de la ligne est **coupé**.',
      'Les lettres accentuées sont remplacées par la lettre simple (é devient e) ; les autres signes inconnus deviennent « ? ».',
      'Le nouveau texte s\'écrit par-dessus l\'ancien : effacez d\'abord, ou complétez avec des espaces.',
    ],
    legende: 'L\'écran OLED affiche deux lignes, attend deux secondes, puis s\'efface.',
  },
  {
    t: 'grove_oled_effacer',
    titre: 'OLED : effacer l\'écran',
    sert: '**Efface tout** l\'écran OLED.',
    util: [
      'Placez-le avant d\'écrire un nouveau texte, pour ne pas garder de restes de l\'ancien.',
    ],
    savoir: [
      'L\'effacement prend un court instant : évitez de le répéter à chaque tour d\'une boucle rapide.',
    ],
    legende: 'L\'écran OLED affiche deux lignes, attend deux secondes, puis s\'efface.',
  },
  {
    t: 'grove_barre_niveau',
    titre: 'barre de LED sur … niveau … (0 à 10)',
    sert: 'Allume les LED de la **barre de LED Grove** de la première jusqu\'au **niveau** choisi, de **0** (toutes éteintes) à **10** (toutes allumées), comme une jauge.',
    util: [
      'Choisissez le **port Grove** où la barre est branchée (P0 / P14, P1 / P15…).',
      'Mettez dans la case un nombre, ou une mesure ramenée entre 0 et 10 (par exemple la lumière divisée par 100).',
    ],
    savoir: [
      'La barre occupe **deux broches** : celles du port choisi.',
      'Elle compte 10 LED : 8 vertes, 1 orange et 1 rouge.',
      'Un nombre à virgule est arrondi à l\'entier inférieur ; au-delà de 10, toutes les LED sont allumées.',
    ],
    legende: 'La barre de LED (port P0 / P14) montre la lumière mesurée sur P1 : plus il y a de lumière, plus il y a de LED allumées.',
  },
  {
    t: 'grove_barre_led',
    titre: 'barre de LED sur … LED n° … …',
    sert: 'Allume ou éteint **une seule LED** de la barre de LED Grove, sans toucher aux autres.',
    util: [
      'Choisissez le port de la barre, puis écrivez le numéro de la LED, de **1 à 10**.',
      'Choisissez **allumée** ou **éteinte**.',
    ],
    savoir: [
      'Un numéro en dehors de 1 à 10 ne fait rien.',
      'La barre occupe **deux broches** : celles du port choisi.',
    ],
    legende: 'Les LED de la barre s\'allument l\'une après l\'autre, comme un chenillard.',
  },
  {
    t: 'grove_bmp280',
    titre: 'BMP280 : …',
    sert: 'Renvoie la **pression de l\'air** (en hPa), la **température** (en °C) ou l\'**altitude** estimée (en m) mesurées par le capteur Grove BMP280.',
    valeur: 'nombre',
    util: [
      'Choisissez la grandeur : **pression (hPa)**, **température (°C)** ou **altitude (m)**.',
    ],
    savoir: [
      'Au niveau de la mer, la pression de l\'air est d\'environ **1013 hPa** ; elle baisse quand on monte.',
      'L\'altitude est **calculée** à partir de la pression, en prenant 1013,25 hPa au niveau de la mer : elle varie aussi avec la météo.',
      'Le capteur se branche sur un port **I2C**. ' + 'Dans le simulateur, réglez les valeurs avec les curseurs du tableau « Périphériques ».',
    ],
    legende: 'La pression de l\'air mesurée par le BMP280 s\'affiche chaque seconde.',
  },
  {
    t: 'grove_sgp30',
    titre: 'qualité de l\'air SGP30 : …',
    sert: 'Renvoie une mesure de la **qualité de l\'air** faite par le capteur Grove SGP30 : l\'**eCO₂** (en ppm) ou les **COV totaux** (en ppb).',
    valeur: 'nombre',
    util: [
      'Choisissez la grandeur : **eCO₂ (ppm)** ou **COV totaux (ppb)**.',
    ],
    savoir: [
      'Les **COV** sont des composés organiques volatils (solvants, parfums, colles…) ; l\'**eCO₂** est une estimation du CO₂ calculée par le capteur, pas une vraie mesure de CO₂.',
      'Pendant les **15 premières secondes**, le capteur chauffe : il renvoie 400 ppm et 0 ppb.',
      'Le capteur se branche sur un port **I2C**. ' + 'Dans le simulateur, réglez les valeurs avec les curseurs du tableau « Périphériques ».',
    ],
    legende: 'Un visage triste s\'affiche quand les COV dépassent 500 ppb, un visage content sinon.',
  },
  {
    t: 'grove_rtc_regler',
    titre: 'régler l\'horloge au jour … mois … année … à … h … min … s',
    sert: 'Met l\'**horloge temps réel** Grove (DS1307 ou DS3231) à la date et à l\'heure indiquées.',
    util: [
      'Écrivez la date (jour, mois, année) et l\'heure (heures de 0 à 23, minutes, secondes).',
      'Placez ce bloc dans le bloc « au démarrage », téléversez le programme **une fois**, puis **retirez le bloc** et téléversez à nouveau.',
    ],
    savoir: [
      'La **pile** du module garde l\'heure, même carte débranchée : si le bloc reste dans le programme, l\'horloge est remise à la même heure à chaque démarrage.',
      'Le module se branche sur un port **I2C**.',
      'Dans le simulateur, l\'horloge suit l\'heure de l\'ordinateur, décalée de ce que le programme a réglé.',
    ],
    legende: 'L\'horloge est réglée une fois au démarrage, puis l\'heure défile toutes les 5 secondes.',
  },
  {
    t: 'grove_rtc_lire',
    titre: 'horloge : …',
    sert: 'Renvoie un élément de la date ou de l\'heure de l\'horloge temps réel : l\'**heure** (0 à 23), la **minute**, la **seconde**, le **jour**, le **mois** ou l\'**année**.',
    valeur: 'nombre',
    util: [
      'Choisissez l\'élément à lire.',
      'Comparez-le à un nombre dans un bloc « si » pour déclencher une action à une heure précise.',
    ],
    savoir: [
      'Pour réagir à une heure précise (un réveil), testez **l\'heure et la minute** ensemble avec le bloc « et ».',
      'L\'horloge doit d\'abord avoir été réglée avec le bloc « régler l\'horloge au … ».',
    ],
    legende: 'Le buzzer branché sur P0 sonne à 7 h 30.',
  },
  {
    t: 'grove_rtc_texte',
    titre: 'horloge : heure en texte (hh:mm:ss)',
    sert: 'Renvoie l\'**heure** de l\'horloge temps réel sous forme de **texte** « hh:mm:ss », par exemple « 08:05:30 ».',
    valeur: 'texte',
    util: [
      'Affichez le texte sur la matrice de LED (bloc « faire défiler ») ou sur un écran (LCD, OLED…).',
    ],
    savoir: [
      'Les nombres plus petits que 10 sont écrits avec un **0 devant** : 8 h 5 devient « 08:05 ».',
    ],
    legende: 'L\'horloge est réglée une fois au démarrage, puis l\'heure défile toutes les 5 secondes.',
  },
  {
    t: 'grove_pca_init',
    titre: 'initialiser le pilote 16 servos à l\'adresse …',
    sert: 'Prépare le **pilote 16 servos** (PCA9685), qui commande jusqu\'à 16 servomoteurs.',
    util: [
      'Placez ce bloc dans le bloc « au démarrage ».',
      'Choisissez l\'adresse : **0x7F** pour le module Grove, **0x40** pour la plupart des autres cartes PCA9685.',
    ],
    savoir: [
      'Avec le module Grove (adresse 0x7F), ce bloc est **facultatif** ; avec l\'adresse 0x40, il est **indispensable**.',
      'Le pilote 16 servos (PCA9685) se branche sur un port **I2C** ; les servomoteurs se branchent sur ses **voies 0 à 15**.',
    ],
    legende: 'Le servomoteur branché sur la voie 0 du pilote 16 servos va de 0 à 180°, puis revient, sans fin.',
  },
  {
    t: 'grove_pca_angle',
    titre: 'pilote 16 servos : servo n° … à … °',
    sert: 'Place le **servomoteur** branché sur une voie du pilote 16 servos à l\'angle choisi.',
    util: [
      'Écrivez le numéro de la voie, de **0 à 15**, puis l\'angle, de **0 à 180°**.',
    ],
    savoir: [
      'Un numéro de voie ou un angle hors limites est ramené à la limite la plus proche.',
      'Le programme **n\'attend pas** que le servomoteur soit arrivé : ajoutez un bloc « attendre ».',
      'Dans le simulateur, le servomoteur apparaît dans le montage sous le nom S0 à S15.',
    ],
    legende: 'Le servomoteur branché sur la voie 0 du pilote 16 servos va de 0 à 180°, puis revient, sans fin.',
  },
  {
    t: 'grove_pca_continu',
    titre: 'pilote 16 servos : servo continu n° … à … %',
    sert: 'Fait tourner le **servomoteur à rotation continue** branché sur une voie du pilote 16 servos, à la vitesse choisie.',
    util: [
      'Écrivez le numéro de la voie, de **0 à 15**, puis la vitesse, de **−100 à 100 %** : un nombre négatif fait tourner dans l\'autre sens, **0** arrête.',
    ],
    savoir: [
      'Si le servomoteur tourne encore doucement à 0 %, c\'est qu\'il a besoin d\'un réglage : essayez une petite valeur (1 ou −1, par exemple).',
      'Le servomoteur continue de tourner jusqu\'au prochain bloc qui le commande.',
    ],
    legende: 'Le servomoteur continu de la voie 1 tourne deux secondes dans un sens, puis deux secondes dans l\'autre.',
  },
  {
    t: 'grove_gestes_init',
    titre: 'initialiser le capteur de gestes',
    sert: 'Prépare le **capteur de gestes** Grove (PAJ7620), qui reconnaît les mouvements de la main devant lui.',
    util: [
      'Placez ce bloc dans le bloc « au démarrage ».',
    ],
    savoir: [
      'Ce bloc est **facultatif** : le capteur est préparé tout seul à sa première lecture.',
      'Le capteur de gestes se branche sur un port **I2C**.',
    ],
    legende: 'Le capteur de gestes est préparé, puis le dernier geste détecté s\'affiche chaque seconde.',
  },
  {
    t: 'grove_gestes_lire',
    titre: 'geste détecté',
    sert: 'Renvoie le **nom du dernier geste** détecté (« haut », « gauche », « vague »…), ou un texte vide si aucun geste n\'a été fait depuis la lecture précédente.',
    valeur: 'texte',
    util: [
      'Affichez le résultat, ou rangez-le dans une variable pour le comparer ensuite.',
    ],
    savoir: [
      'Chaque lecture **consomme** le geste : il n\'est donné qu\'une fois. Pour tester plusieurs gestes, rangez d\'abord le résultat du bloc « geste détecté » dans une variable.',
      'Les noms sont écrits sans accents : « arriere ».',
    ],
    legende: 'Le capteur de gestes est préparé, puis le dernier geste détecté s\'affiche chaque seconde.',
  },
  {
    t: 'grove_gestes_est',
    titre: 'le geste détecté est …',
    sert: 'Renvoie **vrai** quand le capteur de gestes vient de détecter le **geste choisi** : vers le haut, le bas, la gauche, la droite, l\'avant, l\'arrière, une rotation dans un sens ou dans l\'autre, ou une vague.',
    valeur: 'logique',
    util: [
      'Choisissez le geste, puis mettez ce bloc dans un bloc « si ».',
    ],
    savoir: [
      'Chaque lecture **consomme** le geste : il n\'est donné qu\'une fois. Pour tester plusieurs gestes, rangez d\'abord le résultat du bloc « geste détecté » dans une variable.',
      'Passez la main à quelques centimètres du capteur, d\'un mouvement franc.',
      'Dans le simulateur, choisissez le geste en cliquant sur le capteur dessiné dans le montage.',
    ],
    legende: 'Un visage heureux s\'affiche quand le capteur détecte un geste vers le haut.',
  },
  {
    t: 'grove_th_init',
    titre: 'initialiser le capteur température & humidité',
    sert: 'Prépare le **capteur de température et d\'humidité** Grove I2C (puce AHT20, aussi vendue sous le nom DHT20).',
    util: [
      'Placez ce bloc dans le bloc « au démarrage ».',
    ],
    savoir: [
      'Ce bloc est **facultatif** : le capteur est préparé tout seul à sa première mesure.',
      'Le capteur se branche sur un port **I2C**.',
    ],
    legende: 'Le capteur est préparé, puis l\'humidité (en %) s\'affiche chaque seconde.',
  },
  {
    t: 'grove_th_mesure',
    titre: 'capteur T&H : …',
    sert: 'Renvoie la **température** (en °C ou en °F) ou l\'**humidité** de l\'air (en %) mesurée par le capteur de température et d\'humidité Grove I2C.',
    valeur: 'nombre',
    util: [
      'Choisissez la grandeur : **température (°C)**, **température (°F)** ou **humidité (%)**.',
    ],
    savoir: [
      'Le résultat peut être un nombre à virgule.',
      'Dans le simulateur, réglez les valeurs avec les curseurs du tableau « Périphériques ».',
    ],
    legende: 'La température mesurée par le capteur s\'affiche chaque seconde.',
  },
  {
    t: 'grove_lcd_init',
    titre: 'initialiser l\'écran LCD 16x2',
    sert: 'Prépare l\'**écran LCD Grove 16x2** : 2 lignes de 16 caractères.',
    util: [
      'Placez ce bloc dans le bloc « au démarrage », avant les autres blocs de l\'écran.',
    ],
    savoir: [
      'Ce bloc est **facultatif** : L\'écran se branche sur un port **I2C** ; il est préparé tout seul à sa première utilisation.',
      'Le rétroéclairage de cet écran est **toujours allumé** ; il ne se commande pas.',
    ],
    legende: 'L\'écran LCD est préparé, puis « Bonjour » s\'écrit sur la première ligne et « micro:bit » sur la seconde.',
    exemple: [B('au_demarrage', null, { DO: S(B('grove_lcd_init'),
      B('grove_lcd_texte', null, { TEXTE: T('Bonjour'), X: N(0), Y: N(0) }),
      B('grove_lcd_texte', null, { TEXTE: T('Galaxia'), X: N(0), Y: N(1) })) })],
  },
  {
    t: 'grove_lcd_texte',
    titre: 'LCD : afficher … en x … y …',
    sert: 'Écrit un **texte** ou un **nombre** sur l\'écran LCD 16x2, à partir de la position choisie.',
    util: [
      'Écrivez le texte, ou mettez-y un bloc qui renvoie une valeur.',
      'Choisissez la position : **x** de **0 à 15** (colonne), **y** **0** (ligne du haut) ou **1** (ligne du bas).',
    ],
    savoir: [
      'Ce qui dépasse la fin de la ligne est **coupé**.',
      'Le nouveau texte s\'écrit **par-dessus** l\'ancien sans l\'effacer : un texte plus court laisse la fin de l\'ancien. Effacez d\'abord, ou complétez avec des espaces.',
      'Évitez les **lettres accentuées** : l\'écran ne les connaît pas et affiche un autre signe à la place.',
    ],
    legende: '« Bonjour » s\'affiche en haut à gauche pendant deux secondes, puis l\'écran s\'efface.',
  },
  {
    t: 'grove_lcd_effacer',
    titre: 'LCD : effacer',
    sert: '**Efface tout le texte** de l\'écran LCD 16x2.',
    util: [
      'Placez-le avant d\'écrire un nouveau texte, pour ne pas garder de restes de l\'ancien.',
    ],
    savoir: [
      'Le rétroéclairage reste allumé.',
    ],
    legende: '« Bonjour » s\'affiche en haut à gauche pendant deux secondes, puis l\'écran s\'efface.',
  },
  {
    t: 'grove_lcd_alimenter',
    titre: 'LCD : … l\'affichage',
    sert: '**Masque** ou **fait réapparaître** les caractères de l\'écran LCD 16x2, sans les effacer.',
    util: [
      'Choisissez **éteindre** pour masquer le texte, **allumer** pour le faire réapparaître.',
    ],
    savoir: [
      'Le texte est **gardé** : il revient tel quel avec « allumer ».',
      'Le rétroéclairage de cet écran reste allumé : il ne se commande pas.',
    ],
    legende: '« Bonjour » s\'écrit au démarrage, puis le texte clignote : une seconde visible, une seconde masqué.',
    exemple: [B('au_demarrage', null, { DO: S(B('grove_lcd_texte', null, { TEXTE: T('Bonjour'), X: N(0), Y: N(0) })) }),
      B('boucle_infinie', null, { DO: S(B('grove_lcd_alimenter', { ETAT: 'eteindre' }), ATT(1),
        B('grove_lcd_alimenter', { ETAT: 'allumer' }), ATT(1)) })],
  },
  {
    t: 'grove_lcdrgb_init',
    titre: 'initialiser l\'écran LCD RGB (V4.0)',
    sert: 'Prépare l\'**écran LCD RGB Grove** (version 4.0) : 2 lignes de 16 caractères, avec un fond lumineux dont on choisit la couleur.',
    util: [
      'Placez ce bloc dans le bloc « au démarrage », avant les autres blocs de l\'écran.',
    ],
    savoir: [
      'Ce bloc est **facultatif** : L\'écran se branche sur un port **I2C** ; il est préparé tout seul à sa première utilisation. Le fond s\'allume alors en **blanc**.',
      'D\'après la documentation de ce module, il a besoin d\'une alimentation **5 V**.',
    ],
    legende: 'L\'écran LCD RGB est préparé, puis « Bonjour » s\'écrit sur la première ligne.',
    exemple: [B('au_demarrage', null, { DO: S(B('grove_lcdrgb_init'),
      B('grove_lcdrgb_texte', null, { TEXTE: T('Bonjour'), X: N(0), Y: N(0) })) })],
  },
  {
    t: 'grove_lcdrgb_texte',
    titre: 'LCD RGB : afficher … en x … y …',
    sert: 'Écrit un **texte** ou un **nombre** sur l\'écran LCD RGB, à partir de la position choisie.',
    util: [
      'Écrivez le texte, ou mettez-y un bloc qui renvoie une valeur.',
      'Choisissez la position : **x** de **0 à 15** (colonne), **y** **0** (ligne du haut) ou **1** (ligne du bas).',
    ],
    savoir: [
      'Ce qui dépasse la fin de la ligne est **coupé**.',
      'Le nouveau texte s\'écrit **par-dessus** l\'ancien sans l\'effacer : effacez d\'abord, ou complétez avec des espaces.',
      'Évitez les **lettres accentuées** : l\'écran ne les connaît pas et affiche un autre signe à la place.',
    ],
    legende: 'Le fond passe au bleu, « Bonjour » s\'affiche, puis le rétroéclairage s\'éteint deux secondes plus tard.',
  },
  {
    t: 'grove_lcdrgb_effacer',
    titre: 'LCD RGB : effacer',
    sert: '**Efface tout le texte** de l\'écran LCD RGB.',
    util: [
      'Placez-le avant d\'écrire un nouveau texte, pour ne pas garder de restes de l\'ancien.',
    ],
    savoir: [
      'La couleur du fond ne change pas.',
    ],
    legende: '« Bonjour » s\'affiche deux secondes, puis l\'écran s\'efface.',
    exemple: [B('au_demarrage', null, { DO: S(B('grove_lcdrgb_texte', null, { TEXTE: T('Bonjour'), X: N(0), Y: N(0) }), ATT(2),
      B('grove_lcdrgb_effacer')) })],
  },
  {
    t: 'grove_lcdrgb_alimenter',
    titre: 'LCD RGB : … l\'affichage',
    sert: '**Masque** ou **fait réapparaître** les caractères de l\'écran LCD RGB, sans les effacer.',
    util: [
      'Choisissez **éteindre** pour masquer le texte, **allumer** pour le faire réapparaître.',
    ],
    savoir: [
      'Le texte est **gardé** : il revient tel quel avec « allumer ».',
      'Le fond lumineux se commande à part, avec le bloc « LCD RGB : … le rétroéclairage ».',
    ],
    legende: '« Bonjour » s\'écrit au démarrage, puis le texte clignote : une seconde visible, une seconde masqué.',
    exemple: [B('au_demarrage', null, { DO: S(B('grove_lcdrgb_texte', null, { TEXTE: T('Bonjour'), X: N(0), Y: N(0) })) }),
      B('boucle_infinie', null, { DO: S(B('grove_lcdrgb_alimenter', { ETAT: 'eteindre' }), ATT(1),
        B('grove_lcdrgb_alimenter', { ETAT: 'allumer' }), ATT(1)) })],
  },
  {
    t: 'grove_lcdrgb_fond_couleur',
    titre: 'LCD RGB : rétroéclairage …',
    sert: 'Choisit la **couleur du fond** lumineux de l\'écran LCD RGB dans une liste.',
    util: [
      'Choisissez la couleur dans la liste du bloc.',
    ],
    savoir: [
      'La couleur **noir** éteint le fond.',
      'Pour composer votre propre couleur, utilisez le bloc « LCD RGB : rétroéclairage rouge … vert … bleu … ».',
    ],
    legende: 'Le fond passe au bleu, « Bonjour » s\'affiche, puis le rétroéclairage s\'éteint deux secondes plus tard.',
  },
  {
    t: 'grove_lcdrgb_fond_rvb',
    titre: 'LCD RGB : rétroéclairage rouge … vert … bleu …',
    sert: 'Règle la **couleur du fond** de l\'écran LCD RGB en mélangeant du **rouge**, du **vert** et du **bleu**.',
    util: [
      'Écrivez la quantité de chaque couleur, de **0 à 255** (0, 0, 0 = fond éteint ; 255, 255, 255 = blanc).',
    ],
    savoir: [
      'Une valeur hors de 0 à 255 est ramenée à 0 ou à 255.',
      'Si le rétroéclairage est éteint, la couleur est gardée et apparaît au prochain « allumer le rétroéclairage ».',
    ],
    legende: 'Le fond prend une couleur orange (rouge 255, vert 128, bleu 0), puis « Orange » s\'affiche.',
    exemple: [B('au_demarrage', null, { DO: S(B('grove_lcdrgb_fond_rvb', null, { R: N(255), V: N(128), B: N(0) }),
      B('grove_lcdrgb_texte', null, { TEXTE: T('Orange'), X: N(0), Y: N(0) })) })],
  },
  {
    t: 'grove_lcdrgb_retro',
    titre: 'LCD RGB : … le rétroéclairage',
    sert: '**Éteint** ou **rallume** le fond lumineux de l\'écran LCD RGB.',
    util: [
      'Choisissez **éteindre** ou **allumer**.',
    ],
    savoir: [
      '« Allumer » rétablit la **dernière couleur** choisie.',
      'Le texte reste écrit, mais il est difficile à lire sans fond lumineux.',
    ],
    legende: 'Le fond passe au bleu, « Bonjour » s\'affiche, puis le rétroéclairage s\'éteint deux secondes plus tard.',
  },
  {
    t: 'grove_couleur_init',
    titre: 'initialiser le capteur de couleur',
    sert: 'Prépare le **capteur de couleur** Grove (VEML6040), qui mesure la quantité de rouge, de vert, de bleu et de lumière blanche.',
    util: [
      'Placez ce bloc dans le bloc « au démarrage ».',
    ],
    savoir: [
      'Ce bloc est **facultatif** : le capteur est préparé tout seul à sa première mesure.',
      'Le capteur se branche sur un port **I2C**.',
    ],
    legende: 'Le capteur de couleur est préparé, puis l\'intensité de rouge mesurée s\'affiche chaque seconde.',
  },
  {
    t: 'grove_couleur_lire',
    titre: 'capteur de couleur : canal …',
    sert: 'Renvoie la quantité de **rouge**, de **vert**, de **bleu** ou de lumière **blanche** reçue par le capteur de couleur.',
    valeur: 'nombre',
    util: [
      'Choisissez le canal.',
      'Pour reconnaître une couleur, comparez les canaux entre eux : par exemple, l\'objet est plutôt rouge si le rouge est plus grand que le vert et le bleu.',
    ],
    savoir: [
      'Ce sont des **valeurs brutes** (de 0 à 65535) : elles dépendent beaucoup de l\'éclairage et de la distance de l\'objet.',
      'Placez l\'objet tout près du capteur, toujours à la même distance.',
    ],
    legende: 'Le capteur de couleur est préparé, puis l\'intensité de rouge mesurée s\'affiche chaque seconde.',
  },
  {
    t: 'grove_moteur_vitesse',
    titre: 'moteur canal … vitesse …',
    sert: 'Fait tourner le moteur branché sur le canal **1** ou **2** du **pilote de moteurs Grove**, à la vitesse choisie.',
    util: [
      'Choisissez le canal du moteur.',
      'Écrivez la vitesse, de **−63 à 63** : un nombre **négatif** fait tourner dans l\'autre sens, **0** arrête.',
    ],
    savoir: [
      'Le pilote de moteurs Grove (DRV8830) se branche sur un port **I2C** et commande **deux moteurs**, sur les canaux 1 et 2.',
      'Le moteur **continue de tourner** jusqu\'à un autre ordre : pensez au bloc « arrêter le moteur canal … ».',
      'Une vitesse hors de −63 à 63 est ramenée à la limite la plus proche.',
    ],
    legende: 'Le moteur du canal 1 tourne à la vitesse 50 pendant deux secondes, puis s\'arrête.',
  },
  {
    t: 'grove_moteur_action',
    titre: '… le moteur canal …',
    sert: '**Arrête** ou **freine** le moteur du canal choisi du pilote de moteurs Grove, ou **efface son défaut** après une surcharge.',
    util: [
      'Choisissez l\'action, puis le canal (1 ou 2).',
    ],
    savoir: [
      '**Arrêter** laisse le moteur ralentir tout seul ; **freiner** l\'arrête plus vite.',
      'Après une surcharge (moteur bloqué, par exemple), le pilote se protège : **effacez le défaut** pour pouvoir redémarrer le moteur. Le bloc « moteur canal … vitesse … » le fait aussi à chaque fois.',
      'Le pilote de moteurs Grove (DRV8830) se branche sur un port **I2C** et commande **deux moteurs**, sur les canaux 1 et 2.',
    ],
    legende: 'Le moteur du canal 1 tourne à la vitesse 50 pendant deux secondes, puis s\'arrête.',
  },
  {
    t: 'grove_moteur_defaut',
    titre: 'défaut du moteur canal …',
    sert: 'Renvoie le **code de défaut** du canal choisi du pilote de moteurs Grove : **0** si tout va bien.',
    valeur: 'nombre',
    util: [
      'Comparez le résultat à 0 dans un bloc « si » pour détecter un problème (moteur bloqué, surcharge…).',
    ],
    savoir: [
      'Un autre nombre que 0 signale un défaut : utilisez alors le bloc « effacer le défaut sur le moteur canal … ».',
      'Le pilote de moteurs Grove (DRV8830) se branche sur un port **I2C** et commande **deux moteurs**, sur les canaux 1 et 2.',
    ],
    legende: 'Le code de défaut du canal 1 s\'affiche chaque seconde sur la matrice de LED.',
  },
  {
    t: 'grove_scd30_init',
    titre: 'initialiser le capteur CO₂ SCD30',
    sert: 'Prépare le **capteur de CO₂ SCD30**, qui mesure aussi la température et l\'humidité.',
    util: [
      'Placez ce bloc dans le bloc « au démarrage ».',
    ],
    savoir: [
      'Ce bloc est **facultatif** : le capteur est préparé tout seul à sa première mesure.',
      'Le capteur se branche sur un port **I2C**.',
    ],
    legende: 'Le capteur est préparé, puis le CO₂ (en ppm) s\'affiche chaque seconde.',
  },
  {
    t: 'grove_scd30_lire',
    titre: 'SCD30 : …',
    sert: 'Renvoie le **CO₂** (en ppm), la **température** (en °C) ou l\'**humidité** (en %) mesurés par le capteur SCD30.',
    valeur: 'nombre',
    util: [
      'Choisissez la grandeur : **CO₂ (ppm)**, **température (°C)** ou **humidité (%)**.',
    ],
    savoir: [
      'Le CO₂ se mesure en **ppm** (parties par million) : l\'air extérieur en contient environ 400 ppm ; plus la valeur monte dans une salle, plus il faut aérer.',
      'Dans le simulateur, réglez les valeurs avec les curseurs du tableau « Périphériques ».',
    ],
    legende: 'Le CO₂ mesuré par le SCD30 s\'affiche chaque seconde.',
  },
  {
    t: 'grove_scd41_init',
    titre: 'initialiser le capteur CO₂ SCD41',
    sert: 'Prépare le **capteur de CO₂ SCD41**, qui mesure aussi la température et l\'humidité.',
    util: [
      'Placez ce bloc dans le bloc « au démarrage ».',
    ],
    savoir: [
      'Ce bloc est **facultatif** : le capteur est préparé tout seul à sa première mesure.',
      'Le capteur se branche sur un port **I2C**.',
    ],
    legende: 'Le capteur est préparé, puis le CO₂ (en ppm) s\'affiche chaque seconde.',
  },
  {
    t: 'grove_scd41_lire',
    titre: 'SCD41 : …',
    sert: 'Renvoie le **CO₂** (en ppm), la **température** (en °C) ou l\'**humidité** (en %) mesurés par le capteur SCD41.',
    valeur: 'nombre',
    util: [
      'Choisissez la grandeur : **CO₂ (ppm)**, **température (°C)** ou **humidité (%)**.',
    ],
    savoir: [
      'Le CO₂ se mesure en **ppm** (parties par million) : l\'air extérieur en contient environ 400 ppm ; plus la valeur monte dans une salle, plus il faut aérer.',
      'Dans le simulateur, réglez les valeurs avec les curseurs du tableau « Périphériques ».',
    ],
    legende: 'Le CO₂ mesuré par le SCD41 s\'affiche chaque seconde.',
  },
  {
    t: 'grove_dht11_definir',
    titre: 'définir le DHT11 sur …',
    sert: 'Indique sur quelle broche est branché le capteur de température et d\'humidité **DHT11**.',
    util: [
      'Placez ce bloc dans le bloc « au démarrage ».',
      'Choisissez la broche du capteur.',
    ],
    savoir: [
      'Ce bloc est **facultatif** : sans lui, le DHT11 est pris sur la broche **P1**.',
      'Sur la carte **micro:bit V2**, la lecture du DHT est **expérimentale** : le bloc renvoie **-1** quand la mesure échoue, jamais une valeur fausse. Le capteur de température et d\'humidité I2C (AHT20/DHT20) est plus fiable.',
    ],
    legende: 'Le DHT11 est déclaré sur P1, puis la température s\'affiche chaque seconde.',
  },
  {
    t: 'grove_dht11_mesure',
    titre: 'DHT11 : …',
    sert: 'Renvoie la **température** (en °C ou en °F) ou l\'**humidité** (en %) mesurée par le capteur **DHT11**.',
    valeur: 'nombre',
    util: [
      'Choisissez la grandeur : **température (°C)**, **température (°F)** ou **humidité (%)**.',
    ],
    savoir: [
      'Le DHT11 donne **une mesure par seconde** au plus : inutile de le lire plus souvent.',
      'Sur la carte **micro:bit V2**, la lecture du DHT est **expérimentale** : le bloc renvoie **-1** quand la mesure échoue, jamais une valeur fausse. Le capteur de température et d\'humidité I2C (AHT20/DHT20) est plus fiable.',
    ],
    legende: 'Le DHT11 est déclaré sur P1, puis la température s\'affiche chaque seconde.',
  },
  {
    t: 'grove_dht22_definir',
    titre: 'définir le DHT22 sur …',
    sert: 'Indique sur quelle broche est branché le capteur de température et d\'humidité **DHT22**.',
    util: [
      'Placez ce bloc dans le bloc « au démarrage ».',
      'Choisissez la broche du capteur.',
    ],
    savoir: [
      'Ce bloc est **facultatif** : sans lui, le DHT22 est pris sur la broche **P1**.',
      'Sur la carte **micro:bit V2**, la lecture du DHT est **expérimentale** : le bloc renvoie **-1** quand la mesure échoue, jamais une valeur fausse. Le capteur de température et d\'humidité I2C (AHT20/DHT20) est plus fiable.',
    ],
    legende: 'Le DHT22 est déclaré sur P1, puis la température s\'affiche chaque seconde.',
  },
  {
    t: 'grove_dht22_mesure',
    titre: 'DHT22 : …',
    sert: 'Renvoie la **température** (en °C ou en °F) ou l\'**humidité** (en %) mesurée par le capteur **DHT22**.',
    valeur: 'nombre',
    util: [
      'Choisissez la grandeur : **température (°C)**, **température (°F)** ou **humidité (%)**.',
    ],
    savoir: [
      'Le DHT22 donne **une mesure toutes les 2 secondes** au plus : inutile de le lire plus souvent.',
      'Sur la carte **micro:bit V2**, la lecture du DHT est **expérimentale** : le bloc renvoie **-1** quand la mesure échoue, jamais une valeur fausse. Le capteur de température et d\'humidité I2C (AHT20/DHT20) est plus fiable.',
    ],
    legende: 'Le DHT22 est déclaré sur P1, puis la température s\'affiche chaque seconde.',
  },
  /* ---------- Programme ---------- */
  { t: 'g_au_demarrage', titre: 'au démarrage',
    sert: 'Contient les blocs à exécuter **une seule fois**, quand la carte démarre (ou quand la simulation commence).',
    util: ['Glissez dedans les réglages de départ : couleur de la LED, message d\'accueil, valeur de départ des variables.'],
    savoir: ['Les blocs posés **hors** d\'un bloc de départ sont grisés et ne sont pas exécutés.', 'Le bloc « répéter indéfiniment » s\'exécute ensuite, en boucle.'],
    legende: 'Au démarrage, la carte écrit « Bonjour ! » et allume la LED en vert.',
    exemple: [START(AFF(B('text', { TEXT: 'Bonjour !' })), COULEUR('#00ff00'))] },
  { t: 'g_toujours', titre: 'répéter indéfiniment',
    sert: 'Exécute ses blocs **en boucle, sans fin**, après le bloc « au démarrage ».',
    util: ['Placez dedans ce qu\'il faut surveiller ou refaire sans arrêt : lire un capteur, tester un bouton…'],
    savoir: ['Ajoutez un bloc « attendre » pour ne pas répéter trop vite (et ne pas inonder l\'écran de messages).'],
    legende: 'La température s\'affiche chaque seconde.',
    exemple: [LOOP(AFF(B('g_temperature')), ATT(1))] },

  /* ---------- Affichage ---------- */
  { t: 'g_afficher', titre: 'afficher …',
    sert: 'Écrit une ligne sur l\'**écran** de la carte : un texte, un nombre ou le résultat d\'un autre bloc. Le message apparaît aussi dans la console.',
    util: ['Accrochez dans la case un texte, un nombre, une mesure ou une variable.'],
    savoir: ['Chaque bloc écrit **une nouvelle ligne** ; les plus anciennes remontent puis disparaissent.', 'Pour tracer une courbe dans la console, affichez un nombre par ligne.'],
    legende: 'Au démarrage, la carte écrit « Bonjour ! » puis le nombre 42.',
    exemple: [START(AFF(B('text', { TEXT: 'Bonjour !' })), AFF(B('math_number', { NUM: 42 })))] },
  { t: 'g_afficher_texte_valeur', titre: 'afficher … …',
    sert: 'Écrit sur une même ligne un **texte** suivi d\'une **valeur** : pratique pour nommer une mesure.',
    util: ['Mettez le nom dans la première case (« Température : ») et la mesure dans la seconde.'],
    legende: 'Chaque seconde, la carte écrit « Température : » suivi de la température.',
    exemple: [LOOP(ETVAL('Température :', B('g_temperature')), ATT(1))] },
  { t: 'g_effacer', titre: 'effacer l\'écran',
    sert: 'Efface tout ce qui est écrit ou dessiné sur l\'écran de la carte.',
    util: ['Placez-le avant un nouvel affichage pour repartir d\'un écran vide.'],
    legende: 'Chaque seconde, l\'écran s\'efface puis la température s\'affiche seule.',
    exemple: [LOOP(B('g_effacer'), AFF(B('g_temperature')), ATT(1))] },
  { t: 'g_mode_ecran', titre: 'mettre l\'écran en mode …',
    sert: 'Choisit ce que montre l\'écran : la **console** (lignes de texte) ou le **graphique** (courbe des points ajoutés).',
    util: ['Mettez l\'écran en mode graphique au démarrage, puis ajoutez des points avec le bloc « ajouter le point … au graphique ».'],
    legende: 'L\'écran passe en mode graphique et trace la lumière mesurée, point par point.',
    exemple: [START(B('g_mode_ecran', { MODE: 'plot' })), LOOP(B('g_graph_point', null, { VALUE: V(B('g_lumiere')) }), ATTMS(200))] },
  { t: 'g_graph_point', titre: 'ajouter le point … au graphique',
    sert: 'Ajoute un **point** à la courbe de l\'écran en mode graphique ; la courbe avance d\'un pas à chaque point.',
    util: ['Mettez d\'abord l\'écran en mode graphique, puis ajoutez régulièrement une mesure.', 'Réglez l\'échelle verticale avec le bloc « échelle du graphique ».'],
    legende: 'La température est tracée en courbe, un point toutes les 0,5 s, entre 0 et 40 °C.',
    exemple: [START(B('g_mode_ecran', { MODE: 'plot' }), B('g_graph_echelle', null, { MIN: N(0), MAX: N(40) })),
              LOOP(B('g_graph_point', null, { VALUE: V(B('g_temperature')) }), ATTMS(500))] },
  { t: 'g_graph_echelle', titre: 'échelle du graphique de … à …',
    sert: 'Règle les valeurs **minimale** et **maximale** de l\'axe vertical du graphique de l\'écran.',
    util: ['Choisissez des bornes adaptées à la mesure : 0 à 40 pour une température, 0 à 255 pour la lumière.'],
    legende: 'La température est tracée entre 0 et 40 °C.',
    exempleDe: 'g_graph_point' },
  { t: 'g_ecran_texte_xy', titre: 'écrire … en x … y … couleur …',
    sert: 'Écrit un texte **en couleur, à un endroit précis** de l\'écran (160 × 128 pixels).',
    util: ['x va de 0 (à gauche) à 159 (à droite), y de 0 (en haut) à 127 (en bas).', 'Choisissez la couleur avec la pastille du bloc.'],
    savoir: ['Ce bloc dessine sur l\'écran : utilisez-le plutôt que « afficher », qui écrit en mode console.'],
    legende: 'Un bandeau bleu en haut de l\'écran, avec le titre « Galaxia » écrit en blanc.',
    exemple: [START(B('g_ecran_rectangle', { COULEUR: '#1c7ed6' }, { X: N(0), Y: N(0), L: N(160), H: N(24) }),
                    B('g_ecran_texte_xy', { COULEUR: '#ffffff' }, { TEXTE: T('Galaxia'), X: N(50), Y: N(8) }))] },
  { t: 'g_ecran_rectangle', titre: 'rectangle x … y … largeur … hauteur … couleur …',
    sert: 'Dessine un **rectangle plein** sur l\'écran : (x, y) est son coin en haut à gauche.',
    util: ['L\'écran mesure 160 pixels de large et 128 de haut.', 'Superposez plusieurs rectangles pour faire un décor ou une jauge.'],
    legende: 'Un bandeau bleu en haut de l\'écran, avec le titre « Galaxia » écrit en blanc.',
    exempleDe: 'g_ecran_texte_xy' },
  { t: 'g_led_couleur', titre: 'allumer la LED en …',
    sert: 'Allume la **LED couleur** de la carte dans la couleur choisie.',
    util: ['Cliquez sur la pastille du bloc pour choisir la couleur.'],
    savoir: ['Pour une couleur calculée (selon une mesure), utilisez le bloc « allumer la LED rouge … vert … bleu … ».'],
    legende: 'La LED clignote en rouge : allumée une demi-seconde, éteinte une demi-seconde.',
    exemple: [LOOP(COULEUR('#ff0000'), ATTMS(500), B('g_led_eteindre'), ATTMS(500))] },
  { t: 'g_led_rvb', titre: 'allumer la LED rouge … vert … bleu …',
    sert: 'Allume la LED en mélangeant du **rouge**, du **vert** et du **bleu**, chacun de 0 (éteint) à 255 (au maximum).',
    util: ['255, 0, 0 donne du rouge ; 255, 255, 0 du jaune ; 255, 255, 255 du blanc.', 'Accrochez une mesure dans une case pour que la couleur change toute seule.'],
    legende: 'Plus il fait clair, plus la LED est bleue.',
    exemple: [LOOP(B('g_led_rvb', null, { R: N(0), G: N(0), B: V(B('g_lumiere')) }), ATTMS(100))] },
  { t: 'g_led_composante', titre: 'régler la composante … de la LED à …',
    sert: 'Change **une seule** des trois couleurs de la LED (rouge, verte ou bleue), sans toucher aux deux autres.',
    util: ['Choisissez la couleur dans la liste, puis une valeur de 0 à 255.'],
    legende: 'La LED devient de plus en plus rouge, puis recommence.',
    exemple: [LOOP(B('controls_for', { VAR: { name: 'i' } }, { FROM: N(0), TO: N(255), BY: N(15),
      DO: S(B('g_led_composante', { COMP: 'red' }, { VALEUR: V(VAR('i')) }), ATTMS(50)) }))] },
  { t: 'g_led_eteindre', titre: 'éteindre la LED',
    sert: 'Éteint la LED couleur de la carte.',
    util: ['Placez-le après un bloc qui allume la LED, avec un bloc « attendre » entre les deux, pour la faire clignoter.'],
    legende: 'La LED clignote en rouge : allumée une demi-seconde, éteinte une demi-seconde.',
    exempleDe: 'g_led_couleur' },
  { t: 'g_led_lire', titre: 'composante … de la LED',
    sert: 'Donne la valeur actuelle de la couleur choisie de la LED (rouge, verte ou bleue).',
    valeur: 'nombre',
    util: ['Utile pour savoir si la LED est allumée, ou pour augmenter une couleur petit à petit.'],
    legende: 'La LED s\'allume en orange, puis la carte écrit sa composante rouge : 255.',
    exemple: [START(B('g_led_rvb', null, { R: N(255), G: N(120), B: N(0) }), AFF(B('g_led_lire', { COMP: 'red' })))] },

  /* ---------- Boutons et touches ---------- */
  { t: 'g_quand_bouton', titre: 'quand le bouton … est appuyé',
    sert: 'Exécute ses blocs **à chaque appui** sur le bouton A ou B, quoi que fasse le reste du programme.',
    util: ['Choisissez le bouton dans la liste, puis glissez dedans les blocs à exécuter.'],
    savoir: ['Ce bloc se pose seul dans la zone de programmation, pas dans un autre bloc.'],
    legende: 'Le bouton A allume la LED en vert, le bouton B l\'éteint.',
    exemple: [QUAND('g_quand_bouton', { BOUTON: 'a' }, COULEUR('#00ff00')), QUAND('g_quand_bouton', { BOUTON: 'b' }, B('g_led_eteindre'))] },
  { t: 'g_bouton_est', titre: 'bouton … est appuyé',
    sert: 'Répond **vrai** si le bouton choisi est appuyé (ou, avec « a été appuyé », s\'il a été appuyé depuis la dernière question).',
    valeur: 'logique',
    util: ['Accrochez-le dans un bloc « si », placé dans le bloc « répéter indéfiniment ».'],
    savoir: ['« a été appuyé » ne manque aucun appui, même bref ; il ne répond vrai qu\'une fois par appui.', '« A et B » teste les deux boutons ensemble.'],
    legende: 'La LED est verte tant que le bouton A est appuyé, rouge sinon.',
    exemple: [LOOP(SI(BOUTON('a'), S(COULEUR('#00ff00')), S(COULEUR('#ff0000'))))] },
  { t: 'g_nb_appuis', titre: 'nombre d\'appuis sur le bouton …',
    sert: 'Donne le **nombre d\'appuis** sur le bouton depuis la dernière fois qu\'on l\'a demandé (le compte repart alors de 0).',
    valeur: 'nombre',
    util: ['Lisez-le de temps en temps et ajoutez-le à une variable pour compter longtemps.'],
    legende: 'Toutes les 5 secondes, la carte écrit combien de fois le bouton A a été appuyé.',
    exemple: [LOOP(ATT(5), ETVAL('Appuis :', B('g_nb_appuis', { BOUTON: 'a' })))] },
  { t: 'g_quand_touche', titre: 'quand la touche … est touchée',
    sert: 'Exécute ses blocs **à chaque contact** avec une des quatre touches sensitives de la carte (haut, bas, gauche, droite).',
    util: ['Choisissez la touche dans la liste ; il suffit de l\'effleurer du doigt.'],
    legende: 'La touche du haut allume la LED en bleu, celle du bas l\'éteint.',
    exemple: [QUAND('g_quand_touche', { TOUCHE: 'n' }, COULEUR('#0066ff')), QUAND('g_quand_touche', { TOUCHE: 's' }, B('g_led_eteindre'))] },
  { t: 'g_touche_est', titre: 'touche … est touchée',
    sert: 'Répond **vrai** si la touche sensitive choisie est touchée (ou a été touchée).',
    valeur: 'logique',
    util: ['Accrochez-le dans un bloc « si », dans le bloc « répéter indéfiniment ».'],
    legende: 'La LED est jaune tant qu\'on touche la touche de droite, éteinte sinon.',
    exemple: [LOOP(SI(B('g_touche_est', { TOUCHE: 'e', ETAT: 'is_' }), S(COULEUR('#ffcc00')), S(B('g_led_eteindre'))))] },
  { t: 'g_nb_touches', titre: 'nombre de contacts sur la touche …',
    sert: 'Donne le **nombre de contacts** avec la touche depuis la dernière fois qu\'on l\'a demandé.',
    valeur: 'nombre',
    util: ['Comme pour les boutons : lisez-le régulièrement et additionnez-le dans une variable.'],
    legende: 'Toutes les 5 secondes, la carte écrit combien de fois la touche du haut a été touchée.',
    exemple: [LOOP(ATT(5), ETVAL('Contacts :', B('g_nb_touches', { TOUCHE: 'n' })))] },

  /* ---------- Capteurs ---------- */
  { t: 'g_acceleration', titre: 'accélération selon …',
    sert: 'Mesure l\'**accélération** de la carte selon un axe (x, y ou z) : elle change quand on penche ou secoue la carte.',
    valeur: 'nombre',
    util: ['Carte à plat, x et y valent environ 0 ; z mesure la pesanteur.'],
    savoir: ['L\'unité exacte dépend du logiciel de la carte : comparez plutôt des valeurs entre elles.'],
    legende: 'La carte écrit l\'accélération selon x, deux fois par seconde : penchez-la pour la voir changer.',
    exemple: [LOOP(AFF(B('g_acceleration', { AXE: 'x' })), ATTMS(500))] },
  { t: 'g_inclinaison', titre: 'inclinaison … (°)',
    sert: 'Donne l\'**angle** dont la carte est penchée, en degrés : vers l\'avant ou l\'arrière (tangage), à gauche ou à droite (roulis).',
    valeur: 'nombre',
    util: ['Carte à plat, l\'angle vaut environ 0 ; il est négatif d\'un côté, positif de l\'autre.'],
    legende: 'La LED est rouge quand la carte penche de plus de 30° sur le côté, verte sinon.',
    exemple: [LOOP(SI(COMPARE('GT', B('math_single', { OP: 'ABS' }, { NUM: V(B('g_inclinaison', { AXE: 'roll' })) }), N(30)),
      S(COULEUR('#ff0000')), S(COULEUR('#00ff00'))), ATTMS(200))] },
  { t: 'g_quand_geste', titre: 'quand la carte est …',
    sert: 'Exécute ses blocs quand la carte fait le **geste** choisi : secouée, retournée, penchée, en chute libre…',
    util: ['Choisissez le geste dans la liste. Dans le simulateur, « Secouer la carte » ou la liste des gestes le déclenchent.'],
    legende: 'À chaque secousse, la carte tire un nombre entre 1 et 6 et l\'écrit, comme un dé.',
    exemple: [QUAND('g_quand_geste', { GESTE: 'shake' }, AFF(B('math_random_int', null, { FROM: N(1), TO: N(6) })))] },
  { t: 'g_geste_est', titre: 'la carte est …',
    sert: 'Répond **vrai** si la carte est en train de faire le geste choisi.',
    valeur: 'logique',
    util: ['Accrochez-le dans un bloc « si », dans le bloc « répéter indéfiniment ».'],
    legende: 'La LED s\'allume en blanc quand la carte est retournée écran vers le bas.',
    exemple: [LOOP(SI(B('g_geste_est', { GESTE: 'face down' }), S(COULEUR('#ffffff')), S(B('g_led_eteindre'))), ATTMS(200))] },
  { t: 'g_champ_magnetique', titre: 'champ magnétique selon …',
    sert: 'Mesure le **champ magnétique** autour de la carte selon un axe (x, y ou z) : un aimant proche le fait varier fortement.',
    valeur: 'nombre',
    util: ['Approchez un aimant de la carte et regardez la valeur changer.'],
    legende: 'La carte écrit le champ magnétique selon z, deux fois par seconde.',
    exemple: [LOOP(AFF(B('g_champ_magnetique', { AXE: 'z' })), ATTMS(500))] },
  { t: 'g_cap', titre: 'cap de la boussole (°)',
    sert: 'Donne la **direction** vers laquelle pointe la carte, en degrés : 0 = nord, 90 = est, 180 = sud, 270 = ouest.',
    valeur: 'nombre',
    util: ['Tenez la carte à plat, loin des objets en métal.'],
    savoir: ['Calibrez la boussole avant usage avec le bloc « calibrer la boussole ».'],
    legende: 'La LED s\'allume en vert quand la carte pointe à peu près vers le nord.',
    exemple: [LOOP(SI(B('logic_operation', { OP: 'OR' }, { A: V(COMPARE('LT', B('g_cap'), N(20))), B: V(COMPARE('GT', B('g_cap'), N(340))) }),
      S(COULEUR('#00ff00')), S(B('g_led_eteindre'))), ATTMS(200))] },
  { t: 'g_boussole_calibrer', titre: 'calibrer la boussole',
    sert: 'Lance le **réglage** de la boussole : il faut alors tourner la carte dans tous les sens.',
    util: ['Placez-le dans le bloc « au démarrage », avant d\'utiliser le bloc « cap de la boussole ».'],
    legende: 'Au démarrage, la boussole est calibrée, puis la carte écrit le cap chaque seconde.',
    exemple: [START(B('g_boussole_calibrer')), LOOP(AFF(B('g_cap')), ATT(1))] },
  { t: 'g_lumiere', titre: 'niveau de lumière',
    sert: 'Mesure la **lumière** qui arrive sur la carte : plus il fait clair, plus le nombre est grand.',
    valeur: 'nombre',
    util: ['Cachez le capteur avec la main pour voir la valeur baisser.'],
    legende: 'La LED s\'allume en blanc quand il fait sombre, comme une veilleuse.',
    exemple: [LOOP(SI(COMPARE('LT', B('g_lumiere'), N(50)), S(COULEUR('#ffffff')), S(B('g_led_eteindre'))), ATTMS(200))] },
  { t: 'g_temperature', titre: 'température (°C)',
    sert: 'Mesure la **température**, en degrés Celsius.',
    valeur: 'nombre',
    savoir: ['Le capteur est sur la carte : la carte qui chauffe un peu en marche peut fausser la mesure de quelques degrés.'],
    legende: 'Chaque seconde, la carte écrit « Température : » suivi de la température.',
    exempleDe: 'g_afficher_texte_valeur' },

  /* ---------- Son ---------- */
  { t: 'g_son_duree', titre: 'jouer … Hz pendant … ms',
    sert: 'Joue un **son** d\'une fréquence donnée pendant une durée en millisecondes (1000 ms = 1 seconde), puis l\'arrête.',
    util: ['Accrochez une note (bloc « note ») ou un nombre de hertz : plus il est grand, plus le son est aigu.'],
    savoir: ['Le programme attend la fin du son avant de continuer.'],
    legende: 'Le bouton A joue « do, mi, sol ».',
    exemple: [QUAND('g_quand_bouton', { BOUTON: 'a' },
      B('g_son_duree', null, { FREQ: V(B('g_note', { NOTE: '262' })), DUREE: N(300) }),
      B('g_son_duree', null, { FREQ: V(B('g_note', { NOTE: '330' })), DUREE: N(300) }),
      B('g_son_duree', null, { FREQ: V(B('g_note', { NOTE: '392' })), DUREE: N(300) }))] },
  { t: 'g_son', titre: 'jouer … Hz en continu',
    sert: 'Joue un son **sans s\'arrêter**, jusqu\'au bloc « arrêter le son » ou à un autre son.',
    util: ['Changez la fréquence dans une boucle pour faire une sirène.'],
    legende: 'Une sirène : le son monte de 400 à 800 Hz, puis recommence.',
    exemple: [LOOP(B('controls_for', { VAR: { name: 'f' } }, { FROM: N(400), TO: N(800), BY: N(20),
      DO: S(B('g_son', null, { FREQ: V(VAR('f')) }), ATTMS(20)) }))] },
  { t: 'g_son_arreter', titre: 'arrêter le son',
    sert: 'Arrête le son en cours.',
    util: ['Placez-le après un bloc « jouer … Hz en continu ».'],
    legende: 'Le bouton A fait sonner la carte, le bouton B arrête le son.',
    exemple: [QUAND('g_quand_bouton', { BOUTON: 'a' }, B('g_son', null, { FREQ: N(440) })), QUAND('g_quand_bouton', { BOUTON: 'b' }, B('g_son_arreter'))] },
  { t: 'g_son_volume', titre: 'régler le volume à … %',
    sert: 'Règle le **volume** du son, de 0 % (muet) à 100 %.',
    util: ['Placez-le dans le bloc « au démarrage » pour une classe plus calme.'],
    legende: 'Au démarrage, le volume passe à 30 %, puis la carte joue un la.',
    exemple: [START(B('g_son_volume', null, { VOLUME: N(30) }), B('g_son_duree', null, { FREQ: V(B('g_note', { NOTE: '440' })), DUREE: N(500) }))] },
  { t: 'g_note', titre: 'note …',
    sert: 'Donne la **fréquence** d\'une note de musique (do, ré, mi…), en hertz.',
    valeur: 'nombre',
    util: ['Accrochez-le dans le bloc « jouer … Hz pendant … ms ».'],
    legende: 'Le bouton A joue « do, mi, sol ».',
    exempleDe: 'g_son_duree' },

  /* ---------- Radio ---------- */
  { t: 'g_radio_envoyer', titre: 'envoyer par radio …',
    sert: 'Envoie un message par **radio** aux autres cartes Galaxia réglées sur le même canal.',
    util: ['Accrochez un texte ou un nombre.', 'Pour tester sans deux cartes : Fichier > « Multi-éditeur radio ».'],
    savoir: ['Toutes les cartes du même canal reçoivent le message.'],
    legende: 'Le bouton A envoie « bonjour » ; la carte qui le reçoit l\'écrit sur son écran.',
    exemple: [QUAND('g_quand_bouton', { BOUTON: 'a' }, B('g_radio_envoyer', null, { VALUE: T('bonjour') })),
              QUAND('g_radio_recu', null, AFF(B('g_radio_message')))] },
  { t: 'g_radio_recu', titre: 'quand un message radio est reçu',
    sert: 'Exécute ses blocs à chaque **message radio** reçu ; le bloc « message radio reçu » donne son contenu.',
    util: ['Posez-le seul dans la zone de programmation.'],
    legende: 'Le bouton A envoie « bonjour » ; la carte qui le reçoit l\'écrit sur son écran.',
    exempleDe: 'g_radio_envoyer' },
  { t: 'g_radio_message', titre: 'message radio reçu',
    sert: 'Donne le **dernier message** reçu par radio.',
    valeur: 'texte',
    util: ['Utilisez-le dans le bloc « quand un message radio est reçu ».'],
    legende: 'Le bouton A envoie « bonjour » ; la carte qui le reçoit l\'écrit sur son écran.',
    exempleDe: 'g_radio_envoyer' },
  { t: 'g_radio_canal', titre: 'choisir le canal radio …',
    sert: 'Choisit le **canal** radio : seules les cartes réglées sur le même canal se parlent.',
    util: ['Donnez un canal différent à chaque groupe de la classe pour ne pas se mélanger.'],
    legende: 'Au démarrage, la carte passe sur le canal 7 et écrit son canal.',
    exemple: [START(B('g_radio_canal', null, { CANAL: N(7) }), ETVAL('Canal :', B('g_radio_lire_canal')))] },
  { t: 'g_radio_lire_canal', titre: 'canal radio',
    sert: 'Donne le **canal** radio utilisé par la carte.',
    valeur: 'nombre',
    legende: 'Au démarrage, la carte passe sur le canal 7 et écrit son canal.',
    exempleDe: 'g_radio_canal' },

  /* ---------- Broches ---------- */
  { t: 'g_broche_ecrire', titre: 'mettre la broche … à …',
    sert: 'Met une **broche** à 1 (allumée, 3,3 V) ou à 0 (éteinte, 0 V), pour commander une LED ou un relais branché dessus.',
    util: ['Choisissez la broche, puis accrochez vrai/faux ou 1/0.'],
    legende: 'Une LED branchée sur P0 clignote chaque seconde.',
    exemple: [LOOP(B('g_broche_ecrire', { BROCHE: 'P0' }, { ETAT: V(B('logic_boolean', { BOOL: 'TRUE' })) }), ATT(1),
                   B('g_broche_ecrire', { BROCHE: 'P0' }, { ETAT: V(B('logic_boolean', { BOOL: 'FALSE' })) }), ATT(1))] },
  { t: 'g_broche_lire', titre: 'état logique de la broche …',
    sert: 'Lit une broche en **tout ou rien** : 1 si elle reçoit une tension, 0 sinon (bouton, capteur à contact…).',
    valeur: 'nombre',
    legende: 'La LED est verte quand la broche P1 est à 1.',
    exemple: [LOOP(SI(COMPARE('EQ', B('g_broche_lire', { BROCHE: 'P1' }), N(1)), S(COULEUR('#00ff00')), S(B('g_led_eteindre'))), ATTMS(100))] },
  { t: 'g_broche_analogique', titre: 'valeur analogique de la broche …',
    sert: 'Mesure la **tension** sur une broche, sous forme d\'un nombre de 0 à 4095 (potentiomètre, capteur de lumière…).',
    valeur: 'nombre',
    savoir: ['Pour une valeur en volts, utilisez le bloc « tension sur la broche ».'],
    legende: 'La carte écrit la valeur lue sur P0, deux fois par seconde.',
    exemple: [LOOP(AFF(B('g_broche_analogique', { BROCHE: 'P0' })), ATTMS(500))] },
  { t: 'g_tension', titre: 'tension sur la broche … (V)',
    sert: 'Mesure la **tension** sur une broche, en volts (de 0 à environ 3,3 V).',
    valeur: 'nombre',
    legende: 'La carte écrit la tension sur P0 chaque seconde.',
    exemple: [LOOP(ETVAL('Tension (V) :', B('g_tension', { BROCHE: 'P0' })), ATT(1))] },
  { t: 'g_broche_pwm', titre: 'MLI sur la broche … rapport cyclique … %',
    sert: 'Allume et éteint très vite une broche (**MLI**) : à 25 %, elle est allumée un quart du temps. Une LED paraît alors moins lumineuse, un moteur tourne moins vite.',
    util: ['Choisissez un rapport de 0 % (éteint) à 100 % (allumé en permanence).'],
    legende: 'Une LED branchée sur P0 s\'allume doucement, de 0 à 100 %.',
    exemple: [LOOP(B('controls_for', { VAR: { name: 'r' } }, { FROM: N(0), TO: N(100), BY: N(5),
      DO: S(B('g_broche_pwm', { BROCHE: 'P0' }, { RAPPORT: V(VAR('r')) }), ATTMS(50)) }))] },
  { t: 'g_mli_arreter', titre: 'arrêter la MLI sur la broche …',
    sert: 'Arrête la MLI d\'une broche (la broche s\'éteint).',
    legende: 'Le bouton A allume une LED sur P0 à moitié, le bouton B l\'éteint.',
    exemple: [QUAND('g_quand_bouton', { BOUTON: 'a' }, B('g_broche_pwm', { BROCHE: 'P0' }, { RAPPORT: N(50) })),
              QUAND('g_quand_bouton', { BOUTON: 'b' }, B('g_mli_arreter', { BROCHE: 'P0' }))] },

  /* ---------- Temps ---------- */
  { t: 'g_attendre', titre: 'attendre … secondes',
    sert: 'Met le programme **en pause** pendant la durée choisie, en secondes ou en millisecondes.',
    util: ['1 seconde = 1000 millisecondes.'],
    legende: 'La LED clignote en rouge : allumée une demi-seconde, éteinte une demi-seconde.',
    exempleDe: 'g_led_couleur' },
  { t: 'g_attendre_jusqua', titre: 'attendre jusqu\'à …',
    sert: 'Met le programme en pause **jusqu\'à ce que** la condition soit vraie.',
    util: ['Accrochez une condition : bouton appuyé, comparaison d\'une mesure…'],
    legende: 'Au démarrage, la carte attend un appui sur A, puis écrit « C\'est parti ! ».',
    exemple: [START(AFF(B('text', { TEXT: 'Appuie sur A' })), B('g_attendre_jusqua', null, { COND: V(BOUTON('a')) }), AFF(B('text', { TEXT: 'C\'est parti !' })))] },
  { t: 'g_chrono_demarrer', titre: 'remettre le chronomètre à zéro',
    sert: 'Remet le **chronomètre** de la carte à 0 : il compte ensuite le temps qui passe.',
    legende: 'Le bouton A lance le chronomètre, le bouton B écrit le temps écoulé en secondes.',
    exemple: [QUAND('g_quand_bouton', { BOUTON: 'a' }, B('g_chrono_demarrer')),
              QUAND('g_quand_bouton', { BOUTON: 'b' }, AFF(B('g_chrono_lire', { UNITE: 's' })))] },
  { t: 'g_chrono_lire', titre: 'temps du chronomètre en …',
    sert: 'Donne le **temps écoulé** depuis la dernière remise à zéro du chronomètre, en secondes ou en millisecondes.',
    valeur: 'nombre',
    legende: 'Le bouton A lance le chronomètre, le bouton B écrit le temps écoulé en secondes.',
    exempleDe: 'g_chrono_demarrer' },

  /* ---------- Modules ---------- */
  { t: 'g_servo', titre: 'servomoteur sur … angle … °',
    sert: 'Tourne le bras d\'un **servomoteur** à l\'angle choisi, de 0 à 180°.',
    util: ['Choisissez la broche où le servomoteur est branché.'],
    savoir: ['Le montage du simulateur montre le servomoteur et son angle.'],
    legende: 'Le servomoteur sur P1 va à 0°, puis à 180°, toutes les secondes.',
    exemple: [LOOP(B('g_servo', { BROCHE: 'P1' }, { ANGLE: N(0) }), ATT(1), B('g_servo', { BROCHE: 'P1' }, { ANGLE: N(180) }), ATT(1))] },
  { t: 'g_servo_continu', titre: 'servomoteur à rotation continue sur … vitesse … %',
    sert: 'Fait tourner un **servomoteur à rotation continue** : de -100 % (à fond dans un sens) à 100 % (à fond dans l\'autre) ; 0 l\'arrête.',
    legende: 'Le moteur sur P1 tourne dans un sens 2 secondes, puis dans l\'autre 2 secondes.',
    exemple: [LOOP(B('g_servo_continu', { BROCHE: 'P1' }, { VITESSE: N(80) }), ATT(2), B('g_servo_continu', { BROCHE: 'P1' }, { VITESSE: N(-80) }), ATT(2))] },
  { t: 'g_buzzer', titre: 'buzzer sur … jouer … Hz pendant … ms',
    sert: 'Fait sonner un **buzzer** branché sur une broche, à la fréquence et pendant la durée choisies.',
    legende: 'Le bouton A fait biper le buzzer branché sur P0.',
    exemple: [QUAND('g_quand_bouton', { BOUTON: 'a' }, B('g_buzzer', { BROCHE: 'P0' }, { FREQ: V(B('g_note', { NOTE: '440' })), DUREE: N(300) }))] },
  { t: 'g_np_definir', titre: 'ruban Neopixel sur … de … LED',
    sert: 'Déclare un **ruban de LED** Neopixel : sa broche et son nombre de LED.',
    util: ['Placez-le dans le bloc « au démarrage », avant les autres blocs Neopixel, avec la même broche.'],
    savoir: ['Les LED sont numérotées à partir de 0.'],
    legende: 'Un ruban de 8 LED sur P2 s\'allume en bleu, puis sa LED n° 0 passe au rouge.',
    exemple: [START(B('g_np_definir', { BROCHE: 'P2' }, { N: N(8) }), B('g_np_tout', { BROCHE: 'P2', COULEUR: '#0000ff' }),
                    ATT(1), B('g_np_led', { BROCHE: 'P2', COULEUR: '#ff0000' }, { INDEX: N(0) }))] },
  { t: 'g_np_led', titre: 'Neopixel sur … allumer la LED n° … en …',
    sert: 'Allume **une LED** du ruban dans la couleur choisie.',
    util: ['Le numéro va de 0 (première LED) au nombre de LED moins 1.'],
    legende: 'Une lumière rouge court le long du ruban de 8 LED.',
    exemple: [START(B('g_np_definir', { BROCHE: 'P2' }, { N: N(8) })),
              LOOP(B('controls_for', { VAR: { name: 'i' } }, { FROM: N(0), TO: N(7), BY: N(1),
                DO: S(B('g_np_eteindre', { BROCHE: 'P2' }), B('g_np_led', { BROCHE: 'P2', COULEUR: '#ff0000' }, { INDEX: V(VAR('i')) }), ATTMS(150)) }))] },
  { t: 'g_np_tout', titre: 'Neopixel sur … allumer tout en …',
    sert: 'Allume **toutes les LED** du ruban dans la même couleur.',
    legende: 'Un ruban de 8 LED sur P2 s\'allume en bleu, puis sa LED n° 0 passe au rouge.',
    exempleDe: 'g_np_definir' },
  { t: 'g_np_eteindre', titre: 'Neopixel sur … tout éteindre',
    sert: 'Éteint **toutes les LED** du ruban.',
    legende: 'Une lumière rouge court le long du ruban de 8 LED.',
    exempleDe: 'g_np_led' },
  { t: 'g_ultrason', titre: 'distance mesurée par le capteur à ultrasons sur … (cm)',
    sert: 'Mesure la **distance** jusqu\'à un obstacle, en centimètres, avec un capteur à ultrasons Grove (une seule broche).',
    valeur: 'nombre',
    savoir: ['Le résultat vaut -1 si aucun écho ne revient (obstacle trop loin).'],
    legende: 'La LED est rouge quand un obstacle est à moins de 10 cm, verte sinon.',
    exemple: [LOOP(SI(COMPARE('LT', B('g_ultrason', { BROCHE: 'P1' }), N(10)), S(COULEUR('#ff0000')), S(COULEUR('#00ff00'))), ATTMS(200))] },
  { t: 'g_dht', titre: '… du capteur DHT sur …',
    sert: 'Mesure la **température** (°C) ou l\'**humidité de l\'air** (%) avec un capteur DHT11 ou DHT22.',
    valeur: 'nombre',
    savoir: ['Ne mesurez pas plus d\'une fois par seconde (DHT11) ou toutes les 2 secondes (DHT22).', 'Le résultat vaut -999 si le capteur ne répond pas.'],
    legende: 'Toutes les 2 secondes, la carte écrit l\'humidité de l\'air mesurée par un DHT11 sur P7.',
    exemple: [LOOP(ETVAL('Humidité (%) :', B('g_dht', { GRANDEUR: 'h', MODELE: 'DHT11', BROCHE: 'P7' })), ATT(2))] },
  { t: 'g_module_numerique', titre: 'état du module … sur …',
    sert: 'Lit un module **tout ou rien** branché sur une broche : bouton, interrupteur, détecteur de mouvement, capteur d\'inclinaison, suiveur de ligne. Donne 1 ou 0.',
    valeur: 'nombre',
    legende: 'La LED s\'allume en blanc quand le détecteur de mouvement sur P7 voit quelqu\'un.',
    exemple: [LOOP(SI(COMPARE('EQ', B('g_module_numerique', { MODULE: 'mouvement', BROCHE: 'P7' }), N(1)), S(COULEUR('#ffffff')), S(B('g_led_eteindre'))), ATTMS(200))] },
  { t: 'g_module_analogique', titre: 'valeur du module … sur …',
    sert: 'Lit un module **analogique** : potentiomètre, capteur de lumière, capteur de son, humidité du sol. Donne un nombre de 0 à 4095.',
    valeur: 'nombre',
    legende: 'Le potentiomètre branché sur P0 règle la quantité de rouge de la LED.',
    exemple: [LOOP(B('g_led_rvb', null, { R: V(B('g_map', null, { VALEUR: V(B('g_module_analogique', { MODULE: 'potentiometre', BROCHE: 'P0' })), A: N(0), B: N(4095), C: N(0), D: N(255) })), G: N(0), B: N(0) }), ATTMS(100))] },
  { t: 'g_module_sortie', titre: 'mettre le module … sur … à …',
    sert: 'Allume ou éteint un module de **sortie** : LED, relais, moteur vibrant.',
    legende: 'Le bouton A allume la LED branchée sur P0, le bouton B l\'éteint.',
    exemple: [QUAND('g_quand_bouton', { BOUTON: 'a' }, B('g_module_sortie', { MODULE: 'led', BROCHE: 'P0' }, { ETAT: V(B('logic_boolean', { BOOL: 'TRUE' })) })),
              QUAND('g_quand_bouton', { BOUTON: 'b' }, B('g_module_sortie', { MODULE: 'led', BROCHE: 'P0' }, { ETAT: V(B('logic_boolean', { BOOL: 'FALSE' })) }))] },

  /* ---------- Réseau ---------- */
  { t: 'g_wifi_connecter', titre: 'se connecter au Wi-Fi … mot de passe …',
    sert: 'Connecte la carte à un **réseau Wi-Fi** (nom du réseau et mot de passe).',
    util: ['Placez-le dans le bloc « au démarrage ». La carte attend la connexion 10 secondes au plus.'],
    savoir: ['La box donne automatiquement une adresse IP à la carte (DHCP), sauf si le bloc « fixer l\'adresse IP » est placé avant.',
             'Dans le simulateur, tout nom de Wi-Fi mène à une box imitée (192.168.1.1, avec Internet), sauf le nom d\'un point d\'accès créé par une autre carte simulée. La console décrit la connexion.'],
    legende: 'Au démarrage, la carte se connecte au Wi-Fi, puis écrit son adresse IP.',
    exemple: [START(B('g_wifi_connecter', null, { SSID: T('nom du réseau'), MDP: T('mot de passe') }), AFF(B('g_wifi_ip')))] },
  { t: 'g_wifi_connecte', titre: 'connecté au Wi-Fi',
    sert: 'Répond **vrai** si la carte est connectée au Wi-Fi.',
    valeur: 'logique',
    legende: 'La LED est verte quand la carte est connectée, rouge sinon.',
    exemple: [START(B('g_wifi_connecter', null, { SSID: T('nom du réseau'), MDP: T('mot de passe') })),
              LOOP(SI(B('g_wifi_connecte'), S(COULEUR('#00ff00')), S(COULEUR('#ff0000'))), ATT(1))] },
  { t: 'g_wifi_ip', titre: 'adresse IP de la carte',
    sert: 'Donne l\'**adresse IP** de la carte sur le réseau Wi-Fi.',
    valeur: 'texte',
    legende: 'Au démarrage, la carte se connecte au Wi-Fi, puis écrit son adresse IP.',
    exempleDe: 'g_wifi_connecter' },
  { t: 'g_http_get', titre: 'contenu de la page web …',
    sert: 'Lit une **page web** (requête HTTP) et donne son texte.',
    valeur: 'texte',
    util: ['La carte doit d\'abord être connectée au Wi-Fi.'],
    savoir: ['Pour sortir du réseau local, la requête passe par la **passerelle** (la box, qui joue le rôle de **routeur**) jusqu\'au **serveur** sur Internet.',
             'Une adresse en **https** est chiffrée pendant le trajet ; en **http**, elle circule en clair.',
             'Dans le simulateur, aucune requête ne part sur Internet : la console montre le trajet (carte, box, Internet, serveur) et la réponse est imitée.'],
    legende: 'Au démarrage, la carte se connecte, lit une page web et écrit son contenu.',
    exemple: [START(B('g_wifi_connecter', null, { SSID: T('nom du réseau'), MDP: T('mot de passe') }), AFF(B('g_http_get', null, { URL: T('http://example.com') })))] },

  /* ---------- Réseau : adresses, messages entre cartes, chiffrement (reseau.js) ---------- */
  { t: 'g_wifi_ip_fixe', titre: 'fixer l\'adresse IP … masque … passerelle …',
    sert: 'Donne à la carte une **adresse IP fixe**, choisie par vous, au lieu de l\'adresse donnée automatiquement par la box.',
    util: ['Placez-le **avant** « se connecter au Wi-Fi ».',
           'L\'adresse doit appartenir au réseau de la box et ne pas être déjà prise : avec la box 192.168.1.1 et le masque 255.255.255.0, choisissez entre 192.168.1.2 et 192.168.1.254.',
           'La **passerelle** est l\'adresse de la box : c\'est par elle que passent les messages vers les autres réseaux et Internet.'],
    savoir: ['Le **masque** 255.255.255.0 indique que les trois premiers nombres de l\'adresse désignent le réseau, le dernier la carte.',
             'Deux cartes avec la même adresse : conflit, les messages n\'arrivent plus correctement. Une adresse d\'un autre réseau (192.168.2.20 par exemple) : la carte ne peut échanger avec personne. La console du simulateur explique ces pannes.'],
    legende: 'La carte prend l\'adresse fixe 192.168.1.20, se connecte au Wi-Fi et écrit son adresse.',
    exemple: [START(B('g_wifi_ip_fixe', null, { IP: T('192.168.1.20'), MASQUE: T('255.255.255.0'), PASSERELLE: T('192.168.1.1') }),
                    B('g_wifi_connecter', null, { SSID: T('Labo-Techno'), MDP: T('mot de passe') }), AFF(B('g_wifi_ip')))] },
  { t: 'g_wifi_info', titre: 'masque / passerelle / adresse MAC de la carte',
    sert: 'Donne un paramètre réseau de la carte : son **masque de sous-réseau**, sa **passerelle** ou son **adresse MAC**.',
    valeur: 'texte',
    savoir: ['L\'**adresse MAC** est fixée en usine dans la carte réseau : elle ne change pas. L\'**adresse IP**, elle, dépend du réseau auquel la carte est connectée.'],
    legende: 'Une fois connectée, la carte écrit son adresse IP, son masque, sa passerelle et son adresse MAC.',
    exemple: [START(B('g_wifi_connecter', null, { SSID: T('Labo-Techno'), MDP: T('mot de passe') }), AFF(B('g_wifi_ip')),
                    AFF(B('g_wifi_info', { INFO: 'masque' })), AFF(B('g_wifi_info', { INFO: 'passerelle' })), AFF(B('g_wifi_info', { INFO: 'mac' })))] },
  { t: 'g_wifi_scanner', titre: 'liste des réseaux Wi-Fi visibles',
    sert: 'Donne la **liste des noms** (SSID) des réseaux Wi-Fi que la carte capte.',
    valeur: 'liste',
    savoir: ['Dans le simulateur, la liste contient « Labo-Techno », « Box-Maison » et les points d\'accès créés par les autres cartes simulées.'],
    legende: 'Au démarrage, la carte écrit la liste des réseaux Wi-Fi qu\'elle capte.',
    exemple: [START(AFF(B('g_wifi_scanner')))] },
  { t: 'g_wifi_point_acces', titre: 'créer le point d\'accès Wi-Fi … mot de passe …',
    sert: 'La carte crée **son propre réseau Wi-Fi** : les autres cartes peuvent s\'y connecter, comme à une box.',
    util: ['Le mot de passe doit compter **8 caractères au moins**.',
           'La carte prend l\'adresse 192.168.4.1 ; les cartes qui s\'y connectent reçoivent une adresse du réseau 192.168.4.0.'],
    savoir: ['Ce réseau est **indépendant** du réseau de l\'établissement, mais il n\'a **pas accès à Internet**.'],
    legende: 'La carte crée le réseau « Galaxia-1 » et écrit son adresse IP (192.168.4.1).',
    exemple: [START(B('g_wifi_point_acces', null, { SSID: T('Galaxia-1'), MDP: T('galaxia123') }), AFF(B('g_wifi_ip')))] },
  { t: 'g_reseau_envoyer', titre: 'envoyer … à l\'adresse IP …',
    sert: 'Envoie un message à **une** autre carte du même réseau, désignée par son **adresse IP**.',
    util: ['Les deux cartes doivent être connectées au même Wi-Fi (ou au point d\'accès de l\'une d\'elles).',
           'La carte qui reçoit utilise le bloc « quand un message réseau est reçu ».'],
    savoir: ['Contrairement à la **radio**, qui parle à toutes les cartes du même canal, ce message ne va qu\'à la carte qui a cette adresse.',
             'Dans le simulateur, ouvrez le **multi-éditeur** (menu Fichier) : deux cartes simulées sur le même réseau. La console indique si le message est arrivé ou pourquoi il est perdu.'],
    legende: 'Quand on appuie sur A, la carte envoie « bonjour » à la carte 192.168.1.20.',
    exemple: [START(B('g_wifi_connecter', null, { SSID: T('Labo-Techno'), MDP: T('mot de passe') })),
              QUAND('g_quand_bouton', { BOUTON: 'a' }, B('g_reseau_envoyer', null, { VALUE: T('bonjour'), IP: T('192.168.1.20') }))] },
  { t: 'g_reseau_recu', titre: 'quand un message réseau est reçu',
    sert: 'Exécute les blocs qu\'il contient chaque fois qu\'un **message réseau** arrive.',
    util: ['Le texte reçu est donné par « message réseau reçu », l\'adresse de l\'émetteur par « adresse IP de l\'expéditeur ».'],
    legende: 'Chaque message reçu s\'affiche, précédé de l\'adresse de la carte qui l\'a envoyé.',
    exemple: [START(B('g_wifi_connecter', null, { SSID: T('Labo-Techno'), MDP: T('mot de passe') })),
              QUAND('g_reseau_recu', null, B('g_afficher_texte_valeur', null, { TEXTE: V(B('g_reseau_expediteur')), VALEUR: V(B('g_reseau_message')) }))] },
  { t: 'g_reseau_message', titre: 'message réseau reçu',
    sert: 'Donne le texte du **dernier message réseau** reçu.',
    valeur: 'texte',
    legende: 'Chaque message reçu s\'affiche, précédé de l\'adresse de la carte qui l\'a envoyé.',
    exempleDe: 'g_reseau_recu' },
  { t: 'g_reseau_expediteur', titre: 'adresse IP de l\'expéditeur',
    sert: 'Donne l\'**adresse IP** de la carte qui a envoyé le dernier message réseau.',
    valeur: 'texte',
    util: ['Utile pour **répondre** : « envoyer … à l\'adresse IP » avec ce bloc comme adresse.'],
    legende: 'Chaque message reçu s\'affiche, précédé de l\'adresse de la carte qui l\'a envoyé.',
    exempleDe: 'g_reseau_recu' },
  { t: 'g_chiffrer', titre: 'chiffrer / déchiffrer … avec la clé …',
    sert: '**Chiffre** un texte en décalant chaque lettre de « clé » rangs dans l\'alphabet (code de César), ou le **déchiffre** avec la même clé.',
    valeur: 'texte',
    util: ['L\'émetteur chiffre avec une clé, le destinataire déchiffre avec la **même clé**.',
           'Seules les lettres sans accent sont décalées ; chiffres, espaces et accents restent tels quels.'],
    savoir: ['Le chiffrement protège la **confidentialité** : un message intercepté reste illisible sans la clé.',
             'Le code de César se casse facilement (25 clés seulement) ; les sites en **https** utilisent des chiffrements bien plus solides.'],
    legende: '« Bonjour » chiffré avec la clé 3 devient « Erqmrxu » ; déchiffré avec la clé 3, il redevient « Bonjour ».',
    exemple: [START(AFF(B('g_chiffrer', { MODE: 'chiffrer' }, { TEXTE: T('Bonjour'), CLE: N(3) })),
                    AFF(B('g_chiffrer', { MODE: 'dechiffrer' }, { TEXTE: T('Erqmrxu'), CLE: N(3) })))] },

  /* ---------- Maths ---------- */
  { t: 'g_map', titre: 'convertir … de … – … vers … – …',
    sert: 'Change l\'**échelle** d\'une valeur (règle de trois) : par exemple de 0 – 4095 (mesure) vers 0 – 100 (pourcentage).',
    valeur: 'nombre',
    legende: 'Le potentiomètre branché sur P0 règle la quantité de rouge de la LED.',
    exempleDe: 'g_module_analogique' },

  /* ---------- Blocs standard sans fiche micro:bit : rédigés pour la Galaxia ---------- */
  { t: 'controls_forEach', titre: 'pour chaque élément … dans la liste …',
    sert: 'Répète ses blocs **une fois pour chaque élément** d\'une liste ; la variable prend tour à tour la valeur de chaque élément.',
    util: ['Accrochez une liste, puis utilisez la variable de la boucle dans les blocs du dedans.'],
    legende: 'Au démarrage, la carte écrit les trois prénoms de la liste, l\'un après l\'autre.',
    exemple: [START(B('controls_forEach', { VAR: { name: 'prenom' } }, { LIST: LISTE(T('Léa'), T('Sam'), T('Noé')), DO: S(AFF(VAR('prenom')), ATT(1)) }))] },
  { t: 'controls_flow_statements', titre: 'quitter la boucle / passer à l\'itération suivante',
    sert: '**Sort** de la boucle en cours, ou passe directement au **tour suivant**.',
    util: ['Placez-le dans une boucle, souvent dans un bloc « si ».'],
    legende: 'La carte compte de 1 à 10, mais s\'arrête dès 5.',
    exemple: [START(B('controls_for', { VAR: { name: 'i' } }, { FROM: N(1), TO: N(10), BY: N(1),
      DO: S(AFF(VAR('i')), SI(COMPARE('EQ', VAR('i'), N(5)), S(B('controls_flow_statements', { FLOW: 'BREAK' })))) }))] },
  { t: 'math_single', titre: 'racine carrée, valeur absolue…',
    sert: 'Calcule une **fonction** d\'un nombre : racine carrée, valeur absolue, opposé, logarithme, exponentielle, puissance de 10.',
    valeur: 'nombre',
    util: ['Choisissez la fonction dans la liste du bloc.'],
    legende: 'Au démarrage, la carte écrit la racine carrée de 81 : 9.',
    exemple: [START(AFF(B('math_single', { OP: 'ROOT' }, { NUM: N(81) })))] },
  { t: 'math_round', titre: 'arrondir …',
    sert: '**Arrondit** un nombre à l\'entier le plus proche (ou à l\'entier supérieur ou inférieur).',
    valeur: 'nombre',
    legende: 'Chaque seconde, la carte écrit la température arrondie à l\'entier le plus proche.',
    exemple: [LOOP(AFF(B('math_round', { OP: 'ROUND' }, { NUM: V(B('g_temperature')) })), ATT(1))] },
  { t: 'math_random_float', titre: 'fraction aléatoire',
    sert: 'Donne un nombre **au hasard entre 0 et 1** (par exemple 0,37).',
    valeur: 'nombre',
    legende: 'La LED s\'allume en vert une fois sur deux environ, en rouge sinon, toutes les secondes.',
    exemple: [LOOP(SI(COMPARE('LT', B('math_random_float'), N(0.5)), S(COULEUR('#00ff00')), S(COULEUR('#ff0000'))), ATT(1))] },
  { t: 'math_number_property', titre: '… est pair / impair / premier…',
    sert: 'Répond **vrai** si le nombre a la propriété choisie : pair, impair, premier, entier, positif, négatif, divisible par…',
    valeur: 'logique',
    legende: 'La carte compte de 1 à 6 et allume la LED en vert pour les nombres pairs, en rouge pour les impairs.',
    exemple: [START(B('controls_for', { VAR: { name: 'i' } }, { FROM: N(1), TO: N(6), BY: N(1),
      DO: S(AFF(VAR('i')), SI(B('math_number_property', { PROPERTY: 'EVEN' }, { NUMBER_TO_CHECK: V(VAR('i')) }), S(COULEUR('#00ff00')), S(COULEUR('#ff0000'))), ATT(1)) }))] },
  { t: 'math_trig', titre: 'sin, cos, tan…',
    sert: 'Calcule une **fonction trigonométrique** (sinus, cosinus, tangente…) ; l\'angle est en degrés.',
    valeur: 'nombre',
    legende: 'L\'écran trace une vague (sinus) en mode graphique.',
    exemple: [START(B('g_mode_ecran', { MODE: 'plot' }), B('g_graph_echelle', null, { MIN: N(-1), MAX: N(1) })),
              LOOP(B('controls_for', { VAR: { name: 'a' } }, { FROM: N(0), TO: N(360), BY: N(15),
                DO: S(B('g_graph_point', null, { VALUE: V(B('math_trig', { OP: 'SIN' }, { NUM: V(VAR('a')) })) }), ATTMS(100)) }))] },
  { t: 'math_on_list', titre: 'somme / moyenne / maximum de la liste',
    sert: 'Calcule une valeur sur **toute une liste** de nombres : somme, plus petit, plus grand, moyenne, médiane…',
    valeur: 'nombre',
    legende: 'Au démarrage, la carte écrit la moyenne des notes 12, 15 et 9 : 12.',
    exemple: [START(AFF(B('math_on_list', { OP: 'AVERAGE' }, { LIST: LISTE(N(12), N(15), N(9)) })))] },
  { t: 'text_length', titre: 'longueur de …',
    sert: 'Donne le **nombre de caractères** d\'un texte (espaces compris).',
    valeur: 'nombre',
    legende: 'Au démarrage, la carte écrit la longueur de « Galaxia » : 7.',
    exemple: [START(AFF(B('text_length', null, { VALUE: T('Galaxia') })))] },
  { t: 'text_isEmpty', titre: '… est vide',
    sert: 'Répond **vrai** si le texte ne contient aucun caractère.',
    valeur: 'logique',
    legende: 'Au démarrage, la LED s\'allume en rouge, car le texte est vide.',
    exemple: [START(SI(B('text_isEmpty', null, { VALUE: T('') }), S(COULEUR('#ff0000')), S(COULEUR('#00ff00'))))] },
  { t: 'text_changeCase', titre: 'en MAJUSCULES / en minuscules',
    sert: 'Met un texte **en majuscules**, en minuscules, ou une majuscule au début de chaque mot.',
    valeur: 'texte',
    legende: 'Au démarrage, la carte écrit « BONJOUR ».',
    exemple: [START(AFF(B('text_changeCase', { CASE: 'UPPERCASE' }, { TEXT: T('bonjour') })))] },
  { t: 'text_trim', titre: 'supprimer les espaces de …',
    sert: 'Retire les **espaces** au début et/ou à la fin d\'un texte.',
    valeur: 'texte',
    legende: 'Au démarrage, la carte écrit « abc » sans les espaces autour.',
    exemple: [START(AFF(B('text_trim', { MODE: 'BOTH' }, { TEXT: T('   abc   ') })))] },
  { t: 'text_indexOf', titre: 'trouver … dans le texte …',
    sert: 'Donne la **position** d\'un mot dans un texte (1 pour le premier caractère), ou 0 s\'il n\'y est pas.',
    valeur: 'nombre',
    legende: 'Au démarrage, la carte écrit la position de « la » dans « Galaxia » : 3.',
    exemple: [START(AFF(B('text_indexOf', { END: 'FIRST' }, { VALUE: T('Galaxia'), FIND: T('la') })))] },
  { t: 'text_charAt', titre: 'lettre n° … du texte …',
    sert: 'Donne **une lettre** d\'un texte : la première, la dernière, une au hasard, ou celle d\'un numéro donné.',
    valeur: 'texte',
    legende: 'Au démarrage, la carte écrit la première lettre de « Galaxia » : G.',
    exemple: [START(AFF(B('text_charAt', { WHERE: 'FIRST' }, { VALUE: T('Galaxia') })))] },
  { t: 'text_getSubstring', titre: 'dans le texte … obtenir le morceau de … à …',
    sert: 'Donne un **morceau** d\'un texte, entre deux positions.',
    valeur: 'texte',
    legende: 'Au démarrage, la carte écrit les lettres n° 1 à 4 de « Galaxia » : Gala.',
    exemple: [START(AFF(B('text_getSubstring', { WHERE1: 'FROM_START', WHERE2: 'FROM_START' }, { STRING: T('Galaxia'), AT1: N(1), AT2: N(4) })))] },
  { t: 'text_append', titre: 'ajouter le texte … à …',
    sert: 'Ajoute un texte **à la fin** du texte rangé dans une variable.',
    util: ['La variable doit déjà contenir un texte (même vide).'],
    legende: 'À chaque appui sur A, une étoile s\'ajoute au message, qui s\'affiche.',
    exemple: [START(DEF('message', T(''))),
              QUAND('g_quand_bouton', { BOUTON: 'a' }, B('text_append', { VAR: { name: 'message' } }, { TEXT: T('*') }), AFF(VAR('message')))] },
  { t: 'lists_split', titre: 'créer une liste depuis le texte …',
    sert: '**Découpe** un texte en liste à chaque séparateur (une virgule par exemple), ou recolle une liste en texte.',
    valeur: 'liste',
    legende: 'Au démarrage, « rouge,vert,bleu » devient une liste de 3 couleurs, qui s\'affiche.',
    exemple: [START(AFF(B('lists_split', { MODE: 'SPLIT' }, { INPUT: T('rouge,vert,bleu'), DELIM: T(',') })))] },
  { t: 'lists_sort', titre: 'trier la liste …',
    sert: 'Donne la liste **triée** : par ordre croissant ou décroissant, en nombres ou en texte.',
    valeur: 'liste',
    legende: 'Au démarrage, la carte écrit la liste triée : [3, 7, 12].',
    exemple: [START(AFF(B('lists_sort', { TYPE: 'NUMERIC', DIRECTION: '1' }, { LIST: LISTE(N(12), N(3), N(7)) })))] },
  { t: 'lists_reverse', titre: 'inverser la liste …',
    sert: 'Donne la liste **à l\'envers** : le dernier élément devient le premier.',
    valeur: 'liste',
    legende: 'Au démarrage, la carte écrit la liste inversée : [3, 2, 1].',
    exemple: [START(AFF(B('lists_reverse', null, { LIST: LISTE(N(1), N(2), N(3)) })))] },
];

/* ---------- Corrections des fiches standard reprises de la micro:bit : légendes et exemples Galaxia ---------- */
var CORRECTIONS = {
  controls_repeat_ext: { legende: 'Au démarrage, la LED clignote 3 fois en rose, puis reste allumée en vert.' },
  controls_whileUntil: { legende: 'Au démarrage, la carte tire un nombre au hasard entre 1 et 6 et l\'écrit, jusqu\'à obtenir un 6 ; ensuite la LED reste allumée en vert.' },
  controls_for: { legende: 'Au démarrage, les nombres 1, 2, 3, 4 et 5 s\'écrivent l\'un après l\'autre, puis la LED reste allumée en vert.' },
  controls_if: { legende: 'La LED est verte tant que le bouton A est appuyé, rouge sinon.' },
  logic_ternary: { legende: 'Au démarrage, la carte écrit « Chaud » si la température dépasse 25 °C, « Frais » sinon.' },
  logic_compare: { legende: 'La LED est rouge quand la température dépasse 25 °C, verte sinon.' },
  logic_operation: { legende: 'La LED s\'allume en rose seulement quand les boutons A et B sont appuyés ensemble.' },
  logic_negate: { legende: 'La LED est rouge tant que le bouton A n\'est pas appuyé, verte sinon.' },
  logic_boolean: { legende: 'Le bouton A allume ou éteint la LED : la variable « allume » passe de vrai à faux, et inversement.' },
  math_number: { legende: 'Le nombre 42 s\'affiche au démarrage.' },
  math_constant: { legende: 'Au démarrage, la valeur de π s\'affiche sur l\'écran.' },
  math_arithmetic: { legende: 'Au démarrage, le résultat de 3 + 4 (soit 7) s\'affiche.' },
  math_modulo: { legende: 'Au démarrage, le reste de 17 ÷ 5 (soit 2) s\'affiche.' },
  math_random_int: { legende: 'Un nombre au hasard entre 1 et 6 s\'affiche, puis un autre 2 secondes plus tard, sans fin.',
    exemple: [LOOP(AFF(B('math_random_int', null, { FROM: N(1), TO: N(6) })), ATT(2))] },
  text: { legende: 'Le texte « Bonjour ! » s\'affiche au démarrage.', exemple: [START(AFF(B('text', { TEXT: 'Bonjour !' })))] },
  text_join: { legende: 'Au démarrage, la carte écrit « Temp : » suivi de la température.' },
  procedures_defnoreturn: { legende: 'La fonction « clignoter » fait clignoter la LED en rose une fois ; elle est lancée trois fois au démarrage.' },
  procedures_callnoreturn: { legende: 'La fonction « clignoter » fait clignoter la LED en rose une fois ; elle est lancée trois fois au démarrage.' },
  lists_create_with: { legende: 'Au démarrage, trois prénoms sont rangés dans la liste « prenoms » ; à chaque secousse, un prénom tiré au hasard s\'affiche.' },
  lists_repeat: { legende: 'Au démarrage, la liste « scores » reçoit cinq fois le nombre 0, puis elle s\'affiche : [0, 0, 0, 0, 0].' },
  lists_isEmpty: { legende: 'Au démarrage, la liste « courses » est vide : la LED s\'allume en rouge.' },
  lists_getIndex: { legende: 'Le bouton A affiche le premier prénom de la liste (Léa), le bouton B le dernier (Noé).' },
  lists_setIndex: { legende: 'Un appui sur A remplace le prénom n° 2 (Sam) par « Max », puis la liste s\'affiche : [\'Léa\', \'Max\', \'Noé\'].' },
  lists_getSublist: { legende: 'Au démarrage, la carte affiche les éléments n° 2 à n° 4 de la liste [1, 2, 3, 4, 5] : [2, 3, 4].' },
};
Object.assign(CORRECTIONS, {
  grove_potentiometre: { legende: 'L\'angle du potentiomètre branché sur P0 s\'affiche sur l\'écran, puis la mesure recommence.' },
  grove_joystick_direction: { legende: 'La LED s\'allume en vert quand le joystick (axes sur P0 et P1) est poussé vers le haut.' },
  grove_joystick_bouton: { legende: 'La LED s\'allume en rose quand on appuie sur le manche du joystick.' },
  grove_bouton_appuye: { legende: 'La LED s\'allume en rose tant que le bouton poussoir (P0) est enfoncé.' },
});
/* Fiches Grove reprises de la micro:bit (lots 2 et 3) : simulateur, ports et DHT de la Galaxia. */
var SIMU_GROVE = {
  grove_pir: 'Dans le simulateur, cliquez sur la lentille blanche du détecteur dans le montage, ou sur sa broche dans le panneau « Gestes, radio, broches et modules ».',
  grove_mp3_piste: 'Dans le simulateur, aucun son n\'est joué : le panneau « Gestes, radio, broches et modules » et l\'étiquette du module dans le montage montrent le dernier ordre reçu (piste, volume, mode…).',
  grove_joystick_valeur: 'Dans le simulateur, poussez le manche dessiné dans le montage, ou utilisez les curseurs « Joystick X » et « Joystick Y » du panneau « Capteurs simulés ».',
  grove_lumiere: 'Dans le simulateur, réglez la lumière avec le curseur « Entrée analogique » du panneau « Capteurs simulés ».',
  grove_potentiometre: 'Dans le simulateur, tournez le bouton dessiné dans le montage, ou le curseur « Entrée analogique » du panneau « Capteurs simulés ».',
  grove_ultrason_cm: 'Dans le simulateur, réglez la distance avec le curseur « Distance ultrasons (cm) » du panneau « Capteurs simulés ».',
};
var SIMU_GROVE_DEFAUT = 'Dans le simulateur, réglez les valeurs avec les curseurs du panneau « Capteurs simulés » (température, humidité, pression, CO₂, COV).';
var TEXTES_GROVE = [
  [/Sur la Grove Shield, le port \*\*P0\/P14\*\* correspond à la broche P0, le port \*\*P1\/P15\*\* à P1, le port \*\*P2\/P16\*\* à P2\./g,
   'Sur la Galaxia, le port **Grove 2** correspond à la broche P7 (et P6), le port **Grove 1** à P19 (et P20) ; P0, P1 et P2 se branchent par pinces crocodile.'],
  [/\(P0 \/ P14, P1 \/ P15…\)/g, '(Grove 2 : P7 / P6 ; le port Grove 1, P19 / P20, sert au bus I2C)'],
  [/\(port P0 \/ P14\)/g, '(port Grove 2)'],
  [/Branchez le module sur un port Grove de la carte \(P0\/P14, P1\/P15 ou P2\/P16\) et choisissez ce port dans le bloc\./g,
   'Branchez le module sur le port **Grove 2** de la Galaxia (P7 / P6), ou par un cordon à pinces sur deux broches, et choisissez ce port dans le bloc.'],
  [/Pendant l'envoi d'un ordre \(quelques millisecondes\), la liaison USB est prêtée au module : la console continue de fonctionner, mais le module ne peut pas renvoyer d'information \(piste en cours, volume\)\./g,
   'Les ordres partent par la liaison série **UART 1** de la Galaxia ; les réponses du module (piste en cours, volume) ne sont pas lues.'],
  [/Sur la carte \*\*micro:bit V2\*\*, la lecture du DHT est \*\*expérimentale\*\* : le bloc renvoie \*\*-1\*\* quand la mesure échoue, jamais une valeur fausse\. Le capteur de température et d'humidité I2C \(AHT20\/DHT20\) est plus fiable\./g,
   'Sur la Galaxia, la mesure passe par le module **dht** de MicroPython : le bloc renvoie **-1** quand la mesure échoue (capteur mal branché), jamais une valeur fausse.'],
];
function corrigerGrove(f) {
  ['sert', 'util', 'savoir', 'legende'].forEach(function (k) {
    if (!f[k]) return;
    var conv = function (x) {
      if (/Périphériques/.test(x)) return SIMU_GROVE[f.t] || SIMU_GROVE_DEFAUT;
      TEXTES_GROVE.forEach(function (r) { x = x.replace(r[0], r[1]); });
      return x;
    };
    f[k] = Array.isArray(f[k]) ? f[k].map(conv) : conv(f[k]);
  });
}

window.FICHES.forEach(function (f) {
  // Fiches Grove reprises de la micro:bit : leur exemple vient de l'aide micro:bit (EXEMPLES_GROVE_MB), converti.
  if (!f.exemple && !f.exempleDe && typeof EXEMPLES_GROVE_MB !== 'undefined' && EXEMPLES_GROVE_MB[f.t]) f.exemple = convertirMB(EXEMPLES_GROVE_MB[f.t]);
  var c = CORRECTIONS[f.t];
  if (c) Object.assign(f, c);
  if (/^grove_/.test(f.t)) corrigerGrove(f);
  // Textes repris de la micro:bit : l'écran de la Galaxia écrit, il ne fait pas défiler ; pas de matrice de LED.
  ['sert', 'util', 'savoir', 'legende'].forEach(function (k) {
    if (!f[k]) return;
    var conv = function (s) { return s.replace(/fait défiler/g, 'affiche').replace(/faire défiler/g, 'afficher').replace(/défile/g, 's\'affiche')
      .replace(/la matrice de LED/g, 'l\'écran').replace(/micro:bit/g, 'Galaxia'); };
    f[k] = Array.isArray(f[k]) ? f[k].map(conv) : conv(f[k]);
  });
});
