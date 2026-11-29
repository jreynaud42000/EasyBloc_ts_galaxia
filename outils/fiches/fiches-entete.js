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
