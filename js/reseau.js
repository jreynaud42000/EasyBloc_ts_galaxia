// reseau.js : catégorie Réseau étendue (programme de technologie cycle 4, « La circulation de l'information dans un
// réseau informatique », projet d'ajustement de juin 2025) : adresse IP fixe, masque, passerelle, adresse MAC, réseaux
// visibles, point d'accès, messages entre cartes par adresse IP (UDP, port 5005), chiffrement par décalage (César).
// Les quatre blocs Wi-Fi d'origine (connexion, état, adresse IP, page web) restent dans blocs2.js ; leur simulation est
// remplacée ici par celle du réseau simulé.
//
// Réseau simulé : une « box » 192.168.1.1 (réseau 192.168.1.0, masque 255.255.255.0, accès à Internet) pour tout
// nom de Wi-Fi, sauf ceux des points d'accès créés par une carte simulée (réseau 192.168.4.0, sans Internet). Les
// cartes simulées (onglets, multi-éditeur) se voient par un BroadcastChannel. Un message n'arrive que si l'émetteur
// et le destinataire sont sur le même Wi-Fi ET ont tous deux une adresse du réseau de ce Wi-Fi : une adresse fixe mal
// choisie (autre réseau, adresse en double) produit une vraie panne, expliquée dans la console.
'use strict';

(function () {
  const P = Blockly.Python, J = Blockly.JavaScript, C = window.EB_COULEURS;
  const PO = { ATOMIC: P.ORDER_ATOMIC, CALL: P.ORDER_FUNCTION_CALL, NONE: P.ORDER_NONE };
  const JO = { ATOMIC: J.ORDER_ATOMIC, CALL: J.ORDER_FUNCTION_CALL };
  const inst = { previousStatement: null, nextStatement: null };
  const PORT_UDP = 5005;

  // ================================================================ définitions
  Blockly.defineBlocksWithJsonArray([
    { type: 'g_wifi_ip_fixe', message0: 'fixer l\'adresse IP %1 masque %2 passerelle %3',
      args0: [{ type: 'input_value', name: 'IP' }, { type: 'input_value', name: 'MASQUE' }, { type: 'input_value', name: 'PASSERELLE' }],
      inputsInline: true, ...inst, colour: C.reseau,
      tooltip: 'Adresse fixe au lieu d\'une adresse donnée automatiquement par la box (DHCP). À placer avant « se connecter au Wi-Fi ».' },
    { type: 'g_wifi_info', message0: '%1 de la carte',
      args0: [{ type: 'field_dropdown', name: 'INFO', options: [['masque de sous-réseau', 'masque'], ['passerelle', 'passerelle'], ['adresse MAC', 'mac']] }],
      output: 'String', colour: C.reseau, tooltip: 'Paramètres réseau de la carte (texte).' },
    { type: 'g_wifi_scanner', message0: 'liste des réseaux Wi-Fi visibles', output: 'Array', colour: C.reseau,
      tooltip: 'Noms (SSID) des réseaux Wi-Fi que la carte capte.' },
    { type: 'g_wifi_point_acces', message0: 'créer le point d\'accès Wi-Fi %1 mot de passe %2',
      args0: [{ type: 'input_value', name: 'SSID' }, { type: 'input_value', name: 'MDP' }], inputsInline: true, ...inst, colour: C.reseau,
      tooltip: 'La carte crée son propre réseau Wi-Fi (adresse 192.168.4.1), indépendant du réseau de l\'établissement. Mot de passe : 8 caractères au moins.' },
    { type: 'g_reseau_envoyer', message0: 'envoyer %1 à l\'adresse IP %2',
      args0: [{ type: 'input_value', name: 'VALUE' }, { type: 'input_value', name: 'IP' }], inputsInline: true, ...inst, colour: C.reseau,
      tooltip: 'Envoie un message à une autre carte du même réseau (UDP, port ' + PORT_UDP + ').' },
    { type: 'g_reseau_recu', message0: 'quand un message réseau est reçu %1 %2',
      args0: [{ type: 'input_dummy' }, { type: 'input_statement', name: 'DO' }], colour: C.reseau,
      tooltip: 'Le texte reçu est donné par « message réseau reçu », l\'adresse de l\'émetteur par « adresse IP de l\'expéditeur ».' },
    { type: 'g_reseau_message', message0: 'message réseau reçu', output: 'String', colour: C.reseau },
    { type: 'g_reseau_expediteur', message0: 'adresse IP de l\'expéditeur', output: 'String', colour: C.reseau },
    { type: 'g_chiffrer', message0: '%1 %2 avec la clé %3',
      args0: [{ type: 'field_dropdown', name: 'MODE', options: [['chiffrer', 'chiffrer'], ['déchiffrer', 'dechiffrer']] },
        { type: 'input_value', name: 'TEXTE' }, { type: 'input_value', name: 'CLE', check: 'Number' }],
      inputsInline: true, output: 'String', colour: C.reseau,
      tooltip: 'Chiffrement par décalage (code de César) : chaque lettre avance de « clé » rangs dans l\'alphabet. Seul celui qui connaît la clé peut relire le message.' },
  ]);
  window.EB_CHAPEAUX.push('g_reseau_recu');

  // ================================================================ MicroPython (carte)
  const py = P.forBlock;
  const pv = (b, n, d) => P.valueToCode(b, n, PO.NONE) || d;
  const imp = m => { P.definitions_['import_' + m] = 'import ' + m; };
  // Même objet _wifi que les blocs d'origine (blocs2.js : def_wifi) ; reprend leur définition si elle manque.
  function wifi() {
    imp('network'); imp('time');
    P.definitions_['def_wifi'] = P.definitions_['def_wifi'] || [
      '_wifi = network.WLAN(network.STA_IF)',
      'def connecter_wifi(ssid, mot_de_passe, delai=10):',
      '    _wifi.active(True)',
      '    if not _wifi.isconnected():',
      '        _wifi.connect(ssid, mot_de_passe)',
      '        debut = time.time()',
      '        while not _wifi.isconnected() and time.time() - debut < delai:',
      '            time.sleep(0.2)',
      '    return _wifi.isconnected()',
    ].join('\n');
    P.definitions_['def_reseau'] = [
      '_point_acces = None',
      'def interface_active():',
      '    # La carte en point d\'acces repond par cette interface, sinon par son Wi-Fi client.',
      '    if _point_acces and not _wifi.isconnected():',
      '        return _point_acces',
      '    return _wifi',
      'def creer_point_acces(ssid, mot_de_passe):',
      '    global _point_acces',
      '    _point_acces = network.WLAN(network.AP_IF)',
      '    _point_acces.active(True)',
      '    _point_acces.config(essid=ssid, password=mot_de_passe, authmode=3)',
      'def info_reseau(quoi):',
      '    i = interface_active()',
      '    if quoi == "mac":',
      '        return ":".join("%02X" % o for o in i.config("mac"))',
      '    return i.ifconfig()[1 if quoi == "masque" else 2]',
    ].join('\n');
  }
  function udp() {
    wifi(); imp('socket');
    P.definitions_['def_udp'] = [
      'message_reseau = ""',
      'expediteur_reseau = ""',
      '_udp = None',
      'def prise_udp():',
      '    global _udp',
      '    if _udp is None:',
      '        _udp = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)',
      '        _udp.bind(("0.0.0.0", ' + PORT_UDP + '))',
      '        _udp.setblocking(False)',
      '    return _udp',
      'def envoyer_reseau(message, ip):',
      '    prise_udp().sendto(str(message).encode(), (str(ip), ' + PORT_UDP + '))',
      'def recevoir_reseau():',
      '    global message_reseau, expediteur_reseau',
      '    try:',
      '        donnees, origine = prise_udp().recvfrom(256)',
      '    except OSError:',
      '        return False',
      '    message_reseau = donnees.decode()',
      '    expediteur_reseau = origine[0]',
      '    return True',
    ].join('\n');
  }
  py.g_wifi_ip_fixe = b => { wifi(); return `_wifi.active(True)\n_wifi.ifconfig((str(${pv(b, 'IP', "''")}), str(${pv(b, 'MASQUE', "'255.255.255.0'")}), ` +
    `str(${pv(b, 'PASSERELLE', "'192.168.1.1'")}), str(${pv(b, 'PASSERELLE', "'192.168.1.1'")})))\n`; };
  py.g_wifi_info = b => { wifi(); return [`info_reseau("${b.getFieldValue('INFO')}")`, PO.CALL]; };
  py.g_wifi_scanner = () => { wifi(); return ['[r[0].decode() for r in (_wifi.active(True), _wifi.scan())[1]]', PO.ATOMIC]; };
  py.g_wifi_point_acces = b => { wifi(); return `creer_point_acces(str(${pv(b, 'SSID', "'Galaxia'")}), str(${pv(b, 'MDP', "'galaxia123'")}))\n`; };
  // Adresse IP : celle du point d'accès quand la carte en a créé un sans être cliente d'un autre Wi-Fi.
  py.g_wifi_ip = () => { wifi(); return ['interface_active().ifconfig()[0]', PO.CALL]; };
  py.g_reseau_envoyer = b => { udp(); return `envoyer_reseau(${pv(b, 'VALUE', "''")}, ${pv(b, 'IP', "''")})\n`; };
  py.g_reseau_message = () => { udp(); return ['message_reseau', PO.ATOMIC]; };
  py.g_reseau_expediteur = () => { udp(); return ['expediteur_reseau', PO.ATOMIC]; };
  py.g_reseau_recu = () => '';
  py.g_chiffrer = b => {
    P.definitions_['def_cesar'] = [
      'def cesar(texte, cle):',
      '    resultat = ""',
      '    for c in str(texte):',
      '        if "a" <= c <= "z":',
      '            c = chr((ord(c) - 97 + cle) % 26 + 97)',
      '        elif "A" <= c <= "Z":',
      '            c = chr((ord(c) - 65 + cle) % 26 + 65)',
      '        resultat += c',
      '    return resultat',
    ].join('\n');
    const cle = pv(b, 'CLE', '3');
    return [`cesar(${pv(b, 'TEXTE', "''")}, ${b.getFieldValue('MODE') === 'dechiffrer' ? '-(' + cle + ')' : 'int(' + cle + ')'})`, PO.CALL];
  };
  window.EB_RESEAU = {
    // Corps du chapeau « quand un message réseau est reçu », sondé dans la boucle principale (blocs.js).
    sondagePython(corps) { udp(); return P.INDENT + 'if recevoir_reseau():\n' + corps; },
  };

  // ================================================================ simulation
  const js = J.forBlock;
  const jv = (b, n, d) => J.valueToCode(b, n, J.ORDER_NONE) || d;
  js.g_wifi_connecter = b => `await S.wifiConnecter(${jv(b, 'SSID', "''")});\n`;
  js.g_wifi_connecte = () => ['S.reseau.connecte', JO.ATOMIC];
  js.g_wifi_ip = () => ['S.wifiIp()', JO.CALL];
  js.g_http_get = b => [`(await S.httpGet(${jv(b, 'URL', "''")}))`, JO.ATOMIC];
  js.g_wifi_ip_fixe = b => `S.ipFixe(${jv(b, 'IP', "''")}, ${jv(b, 'MASQUE', "'255.255.255.0'")}, ${jv(b, 'PASSERELLE', "'192.168.1.1'")});\n`;
  js.g_wifi_info = b => [`S.infoReseau('${b.getFieldValue('INFO')}')`, JO.CALL];
  js.g_wifi_scanner = () => ['S.scannerWifi()', JO.CALL];
  js.g_wifi_point_acces = b => `await S.pointAcces(${jv(b, 'SSID', "'Galaxia'")}, ${jv(b, 'MDP', "''")});\n`;
  js.g_reseau_envoyer = b => `await S.envoyerReseau(${jv(b, 'VALUE', "''")}, ${jv(b, 'IP', "''")});\n`;
  js.g_reseau_message = () => ['S.messageReseau', JO.ATOMIC];
  js.g_reseau_expediteur = () => ['S.expediteurReseau', JO.ATOMIC];
  js.g_reseau_recu = () => '';
  js.g_chiffrer = b => [`S.cesar(${jv(b, 'TEXTE', "''")}, ${b.getFieldValue('MODE') === 'dechiffrer' ? '-' : ''}(${jv(b, 'CLE', '3')}))`, JO.CALL];

  // ---------------------------------------------------------------- modèle du réseau simulé
  const BOX = { ip: '192.168.1.1', reseau: '192.168.1.0', masque: '255.255.255.0', internet: true };
  const AP = { ip: '192.168.4.1', reseau: '192.168.4.0', masque: '255.255.255.0', internet: false };
  const ID = Math.random().toString(36).slice(2, 10);
  // Adresse « donnée par la box » (DHCP) : stable pour cet onglet, différente d'un onglet à l'autre (le plus souvent).
  const HOTE = 100 + (parseInt(ID.slice(0, 4), 36) % 100);
  const MAC = '24:0A:C4:' + [0, 2, 4].map(i => (parseInt(ID.slice(i, i + 2), 36) % 256).toString(16).padStart(2, '0').toUpperCase()).join(':');
  const pairs = {};           // autres cartes simulées : id -> { ip, ssid, ap, vu }
  const pointsAcces = {};     // points d'accès annoncés : ssid -> id de la carte
  let bus = null;
  try { bus = 'BroadcastChannel' in window ? new BroadcastChannel('galaxia-reseau-v1') : null; } catch (e) { bus = null; }

  const versNombre = ip => { const p = String(ip).trim().split('.'); if (p.length !== 4 || p.some(x => !/^\d{1,3}$/.test(x) || +x > 255)) return null;
    return p.reduce((n, x) => n * 256 + Number(x), 0) >>> 0; };
  const memeReseau = (a, b, masque) => { const na = versNombre(a), nb = versNombre(b), nm = versNombre(masque);
    return na !== null && nb !== null && nm !== null && ((na & nm) >>> 0) === ((nb & nm) >>> 0); };

  function installer() {
    const sim = window.EB_simulateur, S = sim && sim.S;
    if (!S) return setTimeout(installer, 100);
    const actif = () => sim.enCours();
    const info = t => S.afficherInfo('[réseau simulé] ' + t);
    const attente = [];   // messages reçus pas encore lus par le programme

    function reinitialiser() {
      S.reseau = { connecte: false, ssid: '', ip: '0.0.0.0', masque: '0.0.0.0', passerelle: '0.0.0.0', fixe: null, ap: null };
      S.messageReseau = ''; S.expediteurReseau = ''; attente.length = 0;
    }
    reinitialiser();
    // Réseau du Wi-Fi « ssid » : point d'accès d'une carte (sans Internet) ou box (avec Internet).
    const reseauDe = ssid => (pointsAcces[ssid] && pointsAcces[ssid] !== ID) || (S.reseau.ap && S.reseau.ap === ssid) ? AP : BOX;
    function annoncer() {
      if (!bus || !actif()) return;
      const r = S.reseau;
      // Toujours annoncée pendant la simulation (vue Réseau : la carte « en marche », connectée ou non).
      bus.postMessage({ type: 'annonce', id: ID, etiquette: etiquette(), ip: r.ap && !r.connecte ? AP.ip : r.ip, ssid: r.connecte ? r.ssid : r.ap, ap: r.ap,
        masque: r.masque, passerelle: r.passerelle, connecte: !!r.connecte });
    }
    setInterval(annoncer, 1500);

    // ---- Vue Réseau (reseau-vue.js, lot 2) : une Galaxia du plan associée à cette carte fait passer ses messages par le plan.
    const V = () => window.EB_reseauVue;
    const etiquette = () => (V() ? V().etiquette : 'Carte principale');
    const maConfig = () => { const r = S.reseau; return { ip: S.wifiIp(), masque: r.connecte ? r.masque : AP.masque, passerelle: r.connecte ? r.passerelle : AP.ip, connecte: !!(r.connecte || r.ap) }; };
    const planActif = () => !!(V() && V().planPour(etiquette()));
    const noeudPlan = () => { const p = V() && V().planPour(etiquette()); return p && p.etat.appareils.find(a => a.type === 'galaxia' && a.carte === etiquette()); };
    // Cartes en marche (annonces reçues depuis moins de 5 s, plus celle-ci) : leur configuration remplace celle du plan.
    window.EB_reseauCartes = () => {
      const t = Date.now(), res = {};
      for (const p of Object.values(pairs)) if (p.etiquette && t - p.vu < 5000) res[p.etiquette] = { ip: p.ip, masque: p.masque, passerelle: p.passerelle, connecte: p.connecte };
      if (actif()) res[etiquette()] = maConfig();
      return res;
    };
    function journalPlan(res, quoi) {
      for (const t of res.etapes || []) info('plan · ' + t);
      V().animerProgramme(res.chemin || [], !!res.ok, res.proprio);
    }

    Object.assign(S, {
      reseauReinitialiser: reinitialiser,
      ipFixe(ip, masque, passerelle) {
        if (versNombre(ip) === null || versNombre(masque) === null || versNombre(passerelle) === null) {
          info(`paramètres refusés : « ${ip} », « ${masque} », « ${passerelle} » (une adresse s'écrit avec 4 nombres de 0 à 255 séparés par des points)`);
          return;
        }
        S.reseau.fixe = { ip: String(ip).trim(), masque: String(masque).trim(), passerelle: String(passerelle).trim() };
        info(`adresse fixe ${S.reseau.fixe.ip}, masque ${S.reseau.fixe.masque}, passerelle ${S.reseau.fixe.passerelle}`);
        if (S.reseau.connecte) Object.assign(S.reseau, S.reseau.fixe);
      },
      async wifiConnecter(ssid) {
        ssid = String(ssid);
        if (planActif()) {
          const n = noeudPlan(), r = S.reseau, f = r.fixe;
          info(`connexion au Wi-Fi « ${ssid} »…`);
          await S.attendre(300);
          Object.assign(r, { connecte: true, ssid }, f || { ip: n.ip || '', masque: n.masque || '', passerelle: n.passerelle || '' });
          info(`plan du réseau : cette carte est « ${n.nom} » ; adresse ${r.ip || '(aucune)'}${f ? ' (fixée par le programme)' : ' (réglée dans le plan)'}, masque ${r.masque || '?'}, passerelle ${r.passerelle || '(aucune)'}`);
          if (!r.ip) info('attention : aucune adresse IP, ni dans le programme ni dans le plan ; la carte ne pourra échanger avec personne');
          annoncer();
          return;
        }
        info(`connexion au Wi-Fi « ${ssid} »…`);
        await S.attendre(400);
        const net = reseauDe(ssid), r = S.reseau, f = r.fixe;
        Object.assign(r, { connecte: true, ssid },
          f || { ip: net.reseau.replace(/\.0$/, '.' + HOTE), masque: net.masque, passerelle: net.ip });
        info(`connecté à « ${ssid} » (${net === AP ? 'point d\'accès d\'une carte, sans Internet' : 'box ' + BOX.ip + ', avec Internet'}) : ` +
          `adresse ${r.ip}${f ? ' (fixe)' : ' (donnée par ' + (net === AP ? 'le point d\'accès' : 'la box') + ', DHCP)'}, masque ${r.masque}, passerelle ${r.passerelle}`);
        if (!memeReseau(r.ip, net.ip, net.masque)) info(`attention : ${r.ip} n'appartient pas au réseau ${net.reseau} de ce Wi-Fi ; la carte ne pourra échanger avec personne`);
        const double = Object.values(pairs).find(p => p.ssid === ssid && p.ip === r.ip);
        if (double) { double.conflitVu = true; info(`conflit : une autre carte a déjà l'adresse ${r.ip} sur ce réseau`); }
        annoncer();
      },
      wifiIp() { const r = S.reseau; return r.connecte ? r.ip : r.ap ? AP.ip : '0.0.0.0'; },
      infoReseau(quoi) {
        const r = S.reseau;
        if (quoi === 'mac') return MAC;
        if (!r.connecte && r.ap) return quoi === 'masque' ? AP.masque : AP.ip;
        return r.connecte ? r[quoi] : '0.0.0.0';
      },
      scannerWifi() { return ['Labo-Techno', 'Box-Maison'].concat(Object.keys(pointsAcces).filter(s => pointsAcces[s] !== ID)); },
      async pointAcces(ssid, mdp) {
        ssid = String(ssid);
        if (String(mdp).length && String(mdp).length < 8) info('mot de passe trop court (8 caractères au moins) : sur la vraie carte, le point d\'accès refuserait de démarrer');
        S.reseau.ap = ssid;
        info(`point d'accès « ${ssid} » créé : la carte a l'adresse ${AP.ip}, réseau ${AP.reseau} (masque ${AP.masque}), sans accès à Internet`);
        annoncer();
        await S.attendre(100);
      },
      async envoyerReseau(message, ip) {
        const r = S.reseau, moi = S.wifiIp(), ssid = r.connecte ? r.ssid : r.ap;
        message = S.texte(message); ip = String(ip).trim();
        if (planActif()) {
          if (!r.connecte) { info('envoi impossible : la carte n\'est pas connectée (bloc « se connecter au Wi-Fi »)'); return; }
          const res = V().acheminerProgramme(etiquette(), maConfig(), ip);
          info(`plan · ${res.nomSource} (${moi}) → ${ip} : « ${message} »`);
          journalPlan(res);
          if (!res.ok) { info('message perdu : ' + res.panne); await S.attendre(20); return; }
          if (res.destCarte && bus) { bus.postMessage({ type: 'message', versCarte: res.destCarte, de: moi, message }); info(`message remis à ${res.nomArrivee} (${res.destCarte})`); }
          else info(`le message arrive à ${res.nomArrivee}, ${res.destCarte === '' ? 'une Galaxia sans programme associé' : 'qui n\'exécute pas de programme EasyBloc'} : il est ignoré`);
          await S.attendre(20);
          return;
        }
        if (!ssid) { info('envoi impossible : la carte n\'est connectée à aucun réseau Wi-Fi'); return; }
        if (versNombre(ip) === null) { info(`envoi impossible : « ${ip} » n'est pas une adresse IP`); return; }
        const net = reseauDe(ssid), masque = r.connecte ? r.masque : AP.masque;
        if (!memeReseau(moi, net.ip, net.masque)) { info(`message perdu : l'adresse de la carte (${moi}) n'est pas dans le réseau ${net.reseau} du Wi-Fi « ${ssid} »`); return; }
        if (!memeReseau(moi, ip, masque)) {
          info(`message perdu : ${ip} est hors du réseau local (${net.reseau}, masque ${masque}) ; la passerelle ${net.ip} ne connaît aucune carte à cette adresse`);
          return;
        }
        const cibles = Object.values(pairs).filter(p => p.ssid === ssid && p.ip === ip);
        if (!cibles.length) { info(`message perdu : aucune carte n'a l'adresse ${ip} sur le Wi-Fi « ${ssid} »`); return; }
        if (cibles.length > 1) info(`attention : ${cibles.length} cartes ont l'adresse ${ip} (conflit d'adresses) ; le message n'arrive qu'à l'une d'elles`);
        info(`${moi} → ${ip} : « ${message} »`);
        if (bus) bus.postMessage({ type: 'message', de: moi, vers: ip, id: cibles[0].id, ssid, message });
        await S.attendre(20);
      },
      reseauRecevoir() {
        if (!attente.length) return false;
        const m = attente.shift();
        S.messageReseau = m.message; S.expediteurReseau = m.de;
        return true;
      },
      async httpGet(url) {
        const r = S.reseau;
        url = String(url);
        await S.attendre(300);
        if (planActif()) {
          if (!r.connecte) { info(`requête vers ${url} impossible : pas de connexion Wi-Fi`); return ''; }
          const hote = (/^\w+:\/\/([^/:]+)/.exec(url) || [, url])[1];
          const res = V().requeteWeb(etiquette(), maConfig(), hote);
          info(`plan · requête web vers ${hote}`);
          journalPlan(res);
          if (!res.ok) { info('requête perdue : ' + res.panne); return ''; }
          info(`réponse du serveur ${res.nomServeur}`);
          return res.page;
        }
        if (!r.connecte) { info(`requête vers ${url} impossible : pas de connexion Wi-Fi`); return ''; }
        const net = reseauDe(r.ssid);
        if (!net.internet) { info(`requête vers ${url} impossible : le point d'accès « ${r.ssid} » n'est pas relié à Internet`); return ''; }
        if (!memeReseau(r.ip, net.ip, net.masque) || r.passerelle !== net.ip) {
          info(`requête vers ${url} perdue : la passerelle de la carte (${r.passerelle}) n'est pas la box ${net.ip}, ou l'adresse ${r.ip} est hors du réseau ${net.reseau}`);
          return '';
        }
        const hote = (/^\w+:\/\/([^/:]+)/.exec(url) || [, url])[1];
        const chiffre = /^https:/i.test(url);
        info(`${r.ip} → box ${net.ip} (routeur) → Internet → serveur ${hote}${chiffre ? ' (HTTPS : échange chiffré)' : ' (HTTP : échange en clair)'} → réponse`);
        return `(page simulée de ${hote})`;
      },
      cesar(texte, cle) {
        const k = ((Math.trunc(Number(cle) || 0) % 26) + 26) % 26;
        return S.texte(texte).replace(/[a-z]/g, c => String.fromCharCode((c.charCodeAt(0) - 97 + k) % 26 + 97))
          .replace(/[A-Z]/g, c => String.fromCharCode((c.charCodeAt(0) - 65 + k) % 26 + 65));
      },
    });

    // « connecté au Wi-Fi » : état tenu par S.reseau (simulateur.js remet wifiConnecte à faux : sans effet).
    Object.defineProperty(S, 'wifiConnecte', { configurable: true, get: () => !!(S.reseau && S.reseau.connecte), set: () => {} });

    if (bus) bus.onmessage = ev => {
      const d = ev.data || {};
      if (d.type === 'annonce' && d.id !== ID) {
        const avant = pairs[d.id];
        // Changement d'adresse ou de réseau : un nouveau conflit éventuel sera signalé à nouveau.
        const garde = avant && avant.ip === d.ip && avant.ssid === d.ssid ? avant.conflitVu : false;
        pairs[d.id] = { id: d.id, ip: d.ip, ssid: d.ssid, vu: Date.now(), conflitVu: garde,
          etiquette: d.etiquette, masque: d.masque, passerelle: d.passerelle, connecte: d.connecte };
        if (d.ap) pointsAcces[d.ap] = d.id;
        // Annonce d'une autre carte avec mon adresse, sur mon Wi-Fi : conflit (signalé une fois par carte).
        const r = S.reseau;
        if (actif() && r && (r.connecte || r.ap) && (d.connecte || d.ap) && d.ip === S.wifiIp() && d.ssid === (r.connecte ? r.ssid : r.ap) && !pairs[d.id].conflitVu) {
          pairs[d.id].conflitVu = true;
          info(`conflit : une autre carte utilise aussi l'adresse ${d.ip} sur ce réseau`);
        }
      } else if (d.type === 'message' && actif() && (d.id === ID || (d.versCarte && d.versCarte === etiquette()))) {
        if (attente.length < 50) attente.push(d);
        info(`message reçu de ${d.de} : « ${d.message} »`);
      }
    };
    // Une carte qui ne s'annonce plus (onglet fermé, simulation arrêtée) disparaît du réseau.
    setInterval(() => { const t = Date.now(); for (const [id, p] of Object.entries(pairs)) if (t - p.vu > 5000) {
      delete pairs[id]; for (const s of Object.keys(pointsAcces)) if (pointsAcces[s] === id) delete pointsAcces[s]; } }, 2000);
  }
  installer();
})();
