// reseau-vue.js : simulation de réseau dans l'esprit de Filius (maquette A choisie par l'utilisateur, 29/11/2026).
// Vue plein écran par-dessus les blocs : palette d'appareils (Galaxia, ordinateur, commutateur, routeur, serveur web),
// plan où l'on place et relie les appareils, réglages de l'appareil choisi (adresse IP, masque, passerelle ; interfaces
// et table de routage d'un routeur ; page d'un serveur), et deux modes comme Filius : Conception et Simulation. En
// Simulation, ping et requête web d'un appareil vers une adresse : le paquet est animé de lien en lien, chaque étape
// est écrite dans le journal, une panne est signalée à l'endroit exact où le paquet se perd.
// Programme de technologie cycle 4 (projet de juin 2025), « La circulation de l'information dans un réseau » :
// 5e composants et topologie, 4e adressage IP et dépannage, 3e routeur, serveur, table de routage.
// Lot 1 : réseau autonome. Les Galaxia du plan ne sont pas encore reliées aux programmes EasyBloc.
'use strict';

(function () {
  // ================================================================ adresses
  const versNombre = ip => {
    const p = String(ip == null ? '' : ip).trim().split('.');
    if (p.length !== 4 || p.some(x => !/^\d{1,3}$/.test(x) || +x > 255)) return null;
    return p.reduce((n, x) => n * 256 + Number(x), 0) >>> 0;
  };
  const versTexte = n => [24, 16, 8, 0].map(d => (n >>> d) & 255).join('.');
  const memeReseau = (a, b, masque) => {
    const na = versNombre(a), nb = versNombre(b), nm = versNombre(masque);
    return na !== null && nb !== null && nm !== null && ((na & nm) >>> 0) === ((nb & nm) >>> 0);
  };
  const reseauDe = (ip, masque) => { const n = versNombre(ip), m = versNombre(masque); return n === null || m === null ? '?' : versTexte((n & m) >>> 0); };
  const longueurMasque = m => { const n = versNombre(m); let k = 0; for (let i = 31; i >= 0 && n !== null && ((n >>> i) & 1); i--) k++; return k; };

  // ================================================================ appareils
  const TYPES = {
    galaxia: { nom: 'Galaxia', couleur: '#6a2c91', hote: true },
    pc: { nom: 'Ordinateur', couleur: '#4d5966', hote: true },
    switch: { nom: 'Commutateur', couleur: '#0f6e56', hote: false },
    routeur: { nom: 'Routeur', couleur: '#b5481f', hote: false },
    serveur: { nom: 'Serveur web', couleur: '#185fa5', hote: true },
  };
  let etat = { appareils: [], liens: [] };
  let compteur = 1;
  const nouvelId = p => p + (compteur++) + '-' + Math.random().toString(36).slice(2, 6);
  const app = id => etat.appareils.find(a => a.id === id);
  const lien = id => etat.liens.find(l => l.id === id);
  const liensDe = a => etat.liens.filter(l => l.a === a.id || l.b === a.id);
  const autreBout = (l, a) => app(l.a === a.id ? l.b : l.a);
  // Interface d'un routeur sur un lien (créée à la demande).
  function interfaceDe(r, l) {
    r.interfaces = r.interfaces || {};
    if (!r.interfaces[l.id]) r.interfaces[l.id] = { ip: '', masque: '255.255.255.0' };
    return r.interfaces[l.id];
  }
  // Extrémités IP d'un appareil : un hôte a une adresse, un routeur une par lien.
  function adressesDe(a) {
    if (TYPES[a.type].hote) return a.ip ? [{ ip: a.ip, masque: a.masque, lien: (liensDe(a)[0] || {}).id }] : [];
    if (a.type === 'routeur') return liensDe(a).map(l => Object.assign({ lien: l.id }, interfaceDe(a, l))).filter(i => i.ip);
    return [];
  }

  // ================================================================ acheminement
  // Segment (domaine de diffusion) atteint par un lien : on traverse les commutateurs, on s'arrête aux hôtes et routeurs.
  // Renvoie les extrémités joignables : { appareil, lien d'arrivée, chemin (ids des appareils traversés) }.
  function segment(depart, lienDepart) {
    const vus = new Set([depart.id]), res = [], file = [{ a: autreBout(lienDepart, depart), l: lienDepart, chemin: [depart.id] }];
    while (file.length) {
      const { a, l, chemin } = file.shift();
      if (!a || vus.has(a.id)) continue;
      vus.add(a.id);
      const ch = chemin.concat(a.id);
      if (a.type === 'switch') { for (const k of liensDe(a)) if (k.id !== l.id) file.push({ a: autreBout(k, a), l: k, chemin: ch }); }
      else res.push({ appareil: a, lien: l, chemin: ch });
    }
    return res;
  }
  // Cherche l'adresse « ip » dans le segment : hôte ou interface de routeur sur le lien d'arrivée.
  function trouverDans(seg, ip) {
    return seg.filter(e => {
      if (TYPES[e.appareil.type].hote) return e.appareil.ip === ip;
      if (e.appareil.type === 'routeur') return interfaceDe(e.appareil, e.lien).ip === ip;
      return false;
    });
  }

  /** Achemine un paquet de l'appareil « src » vers l'adresse « dst ». Renvoie { ok, chemin, etapes, panne, arrivee }. */
  function acheminer(src, dst, sens) {
    const etapes = [], chemin = [src.id];
    const note = t => etapes.push(t);
    if (versNombre(dst) === null) return { ok: false, chemin, etapes, panne: `« ${dst} » n'est pas une adresse IP` };
    let ici = src, ttl = 16;
    // Premier saut : depuis un hôte
    if (TYPES[src.type].hote) {
      const l = liensDe(src)[0];
      if (!l) return { ok: false, chemin, etapes, panne: `${src.nom} n'est relié à rien (aucun câble ni Wi-Fi)` };
      if (!src.ip || versNombre(src.ip) === null || versNombre(src.masque) === null) return { ok: false, chemin, etapes, panne: `${src.nom} n'a pas d'adresse IP ou de masque valides` };
      if (dst === src.ip) { note(`${src.nom} se répond à lui-même`); return { ok: true, chemin, etapes, arrivee: src }; }
      const seg = segment(src, l);
      let visee = dst;
      if (memeReseau(src.ip, dst, src.masque)) note(`${src.nom} (${src.ip}) : ${dst} est dans son réseau ${reseauDe(src.ip, src.masque)}, envoi direct`);
      else {
        if (!src.passerelle) return { ok: false, chemin, etapes, panne: `${src.nom} : ${dst} est hors de son réseau ${reseauDe(src.ip, src.masque)} et aucune passerelle n'est réglée` };
        if (!memeReseau(src.ip, src.passerelle, src.masque)) return { ok: false, chemin, etapes, panne: `${src.nom} : sa passerelle ${src.passerelle} n'est pas dans son propre réseau ${reseauDe(src.ip, src.masque)}` };
        note(`${src.nom} (${src.ip}) : ${dst} est hors de son réseau, envoi à la passerelle ${src.passerelle}`);
        visee = src.passerelle;
      }
      const trouves = trouverDans(seg, visee);
      if (!trouves.length) return { ok: false, chemin, etapes, panne: `aucun appareil n'a l'adresse ${visee} sur le réseau local de ${src.nom}` };
      if (trouves.length > 1) note(`attention : ${trouves.length} appareils ont l'adresse ${visee} (conflit d'adresses), le paquet n'en atteint qu'un`);
      const e = trouves[0];
      chemin.push(...e.chemin.slice(1));
      if (visee === dst) { note(`arrivée à ${e.appareil.nom} (${dst})`); return { ok: true, chemin, etapes, arrivee: e.appareil }; }
      if (e.appareil.type !== 'routeur') return { ok: false, chemin, etapes, panne: `la passerelle ${visee} est ${e.appareil.nom}, qui n'est pas un routeur` };
      ici = e.appareil;
    }
    // Routeurs successifs
    while (ttl-- > 0) {
      const r = ici;
      const mesIps = liensDe(r).map(l => interfaceDe(r, l).ip);
      if (mesIps.includes(dst)) { note(`arrivée au routeur ${r.nom} (${dst})`); return { ok: true, chemin, etapes, arrivee: r }; }
      // Réseau directement relié ?
      let sortie = null, visee = dst;
      for (const l of liensDe(r)) { const i = interfaceDe(r, l); if (i.ip && memeReseau(i.ip, dst, i.masque)) { sortie = l; break; } }
      if (sortie) note(`${r.nom} : ${dst} est dans le réseau ${reseauDe(dst, interfaceDe(r, sortie).masque)}, relié directement`);
      else {
        // Table de routage : la route la plus précise l'emporte.
        const routes = (r.routes || []).filter(x => versNombre(x.reseau) !== null && versNombre(x.masque) !== null && memeReseau(x.reseau, dst, x.masque))
          .sort((x, y) => longueurMasque(y.masque) - longueurMasque(x.masque));
        if (!routes.length) return { ok: false, chemin, etapes, panne: `${r.nom} : aucune route vers ${dst} (ni réseau relié, ni ligne de la table de routage)` };
        const rt = routes[0];
        visee = rt.via;
        for (const l of liensDe(r)) { const i = interfaceDe(r, l); if (i.ip && memeReseau(i.ip, visee, i.masque)) { sortie = l; break; } }
        if (!sortie) return { ok: false, chemin, etapes, panne: `${r.nom} : la route vers ${rt.reseau} passe par ${visee}, qu'aucune de ses interfaces ne peut joindre` };
        note(`${r.nom} : table de routage, ${rt.reseau}/${longueurMasque(rt.masque)} → routeur suivant ${visee}`);
      }
      const trouves = trouverDans(segment(r, sortie), visee);
      if (!trouves.length) return { ok: false, chemin, etapes, panne: `${r.nom} : aucun appareil n'a l'adresse ${visee} sur le réseau ${reseauDe(interfaceDe(r, sortie).ip, interfaceDe(r, sortie).masque)}` };
      if (trouves.length > 1) note(`attention : ${trouves.length} appareils ont l'adresse ${visee} (conflit d'adresses)`);
      const e = trouves[0];
      chemin.push(...e.chemin.slice(1));
      if (visee === dst) { note(`arrivée à ${e.appareil.nom} (${dst})`); return { ok: true, chemin, etapes, arrivee: e.appareil }; }
      if (e.appareil.type !== 'routeur') return { ok: false, chemin, etapes, panne: `${visee} est ${e.appareil.nom}, qui n'est pas un routeur` };
      ici = e.appareil;
    }
    return { ok: false, chemin, etapes, panne: 'paquet abandonné après 16 routeurs (boucle de routage ?)' };
  }
  // Adresse « source » d'un appareil pour répondre : celle d'un hôte, ou d'une interface de routeur.
  const adresseRetour = a => TYPES[a.type].hote ? a.ip : (adressesDe(a)[0] || {}).ip;

  // ================================================================ interface
  const $ = id => document.getElementById(id);
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let mode = 'conception', choix = null, outil = null, departLien = null, glisse = null, animation = null;

  const vue = document.createElement('section');
  vue.id = 'reseau-vue'; vue.hidden = true;
  vue.setAttribute('role', 'dialog'); vue.setAttribute('aria-label', 'Simulation de réseau');
  vue.innerHTML = `
    <header class="rv-entete">
      <h2>Réseau</h2>
      <div class="rv-modes" role="group" aria-label="Mode">
        <button type="button" data-mode="conception" aria-pressed="true">Conception</button>
        <button type="button" data-mode="simulation" aria-pressed="false">Simulation</button>
      </div>
      <span class="rv-espace"></span>
      <button type="button" id="rv-aide" title="Aide de la simulation de réseau : construire, régler, suivre les paquets, pannes">Aide</button>
      <button type="button" id="rv-exemple" title="Remplace le plan par un réseau d'exemple : réseau local, routeur, serveur web">Exemple</button>
      <button type="button" id="rv-vider" title="Efface tous les appareils du plan">Tout effacer</button>
      <button type="button" id="rv-fermer" class="rv-fermer" title="Fermer la vue Réseau (Échap)">Fermer</button>
    </header>
    <div class="rv-corps">
      <aside class="rv-palette" aria-label="Appareils">
        <p class="rv-titre">Appareils</p>
        ${Object.entries(TYPES).map(([t, d]) => `<button type="button" data-ajout="${t}" title="Ajouter : ${d.nom}"><i style="background:${d.couleur}"></i>${d.nom}</button>`).join('')}
        <p class="rv-titre">Liaison</p>
        <button type="button" id="rv-relier" aria-pressed="false" title="Cliquer sur un appareil puis sur un autre pour les relier (câble ; Wi-Fi pour une Galaxia)"><i class="rv-i-cable"></i>Relier</button>
        <p class="rv-aide" id="rv-aide-palette">Cliquez sur un appareil pour l'ajouter au plan, puis faites-le glisser.</p>
      </aside>
      <div class="rv-plan-cadre"><svg id="rv-plan" role="img" aria-label="Plan du réseau"></svg></div>
      <aside class="rv-reglages" id="rv-reglages" aria-live="polite"></aside>
    </div>
    <div class="rv-journal-cadre">
      <div class="rv-journal-entete"><p class="rv-titre">Journal des paquets</p><button type="button" id="rv-journal-effacer">Effacer le journal</button></div>
      <ol id="rv-journal" aria-live="polite"></ol>
    </div>`;
  document.body.appendChild(vue);
  const plan = $('rv-plan');

  // ---------------------------------------------------------------- dessin
  const L = 96, H = 58;   // taille d'un appareil sur le plan
  function icone(t) {
    switch (t) {
      case 'galaxia': return '<rect x="-11" y="-15" width="22" height="30" rx="3" fill="#fff" opacity=".95"/><rect x="-8" y="-12" width="16" height="11" fill="#1d1d1f"/><circle cx="-3" cy="6" r="3.5" fill="#1d1d1f"/><circle cx="5" cy="3" r="2" fill="#f2c94c"/><circle cx="5" cy="9" r="2" fill="#f2c94c"/>';
      case 'pc': return '<rect x="-14" y="-13" width="28" height="19" rx="2" fill="#fff"/><rect x="-11" y="-10" width="22" height="13" fill="#4d5966"/><rect x="-4" y="6" width="8" height="5" fill="#fff"/><rect x="-9" y="11" width="18" height="3" rx="1" fill="#fff"/>';
      case 'switch': return '<rect x="-16" y="-8" width="32" height="16" rx="3" fill="#fff"/>' + [-11, -5, 1, 7].map(x => `<rect x="${x}" y="-3" width="4" height="5" fill="#0f6e56"/>`).join('') + '<circle cx="12" cy="0" r="1.6" fill="#2f9e5b"/>';
      case 'routeur': return '<circle cx="0" cy="0" r="14" fill="#fff"/><path d="M-8 -3 h10 l-3 -3 M8 3 h-10 l3 3" stroke="#b5481f" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
      case 'serveur': return '<rect x="-11" y="-15" width="22" height="30" rx="2" fill="#fff"/>' + [-11, -2, 7].map(y => `<rect x="-8" y="${y}" width="16" height="6" fill="#185fa5"/><circle cx="5" cy="${y + 3}" r="1.3" fill="#9fe1cb"/>`).join('');
    }
    return '';
  }
  function etiquetteIp(a) {
    const live = configLive(a);
    if (live) return live.connecte ? `${live.ip}/${longueurMasque(live.masque)}` : 'programme : non connectée';
    if (TYPES[a.type].hote) return a.ip ? `${a.ip}/${longueurMasque(a.masque)}` : 'sans adresse';
    if (a.type === 'routeur') { const n = adressesDe(a).length; return n ? n + ' interface' + (n > 1 ? 's' : '') : 'à régler'; }
    return '';
  }
  function dessiner() {
    const largeur = Math.max(900, ...etat.appareils.map(a => a.x + L)), hauteur = Math.max(420, ...etat.appareils.map(a => a.y + H + 40));
    plan.setAttribute('viewBox', `0 0 ${largeur} ${hauteur}`);
    plan.style.width = largeur + 'px'; plan.style.height = hauteur + 'px';
    let s = '';
    for (const l of etat.liens) {
      const a = app(l.a), b = app(l.b); if (!a || !b) continue;
      const wifi = a.type === 'galaxia' || b.type === 'galaxia';
      const x1 = a.x + L / 2, y1 = a.y + H / 2, x2 = b.x + L / 2, y2 = b.y + H / 2;
      s += `<g class="rv-lien${choix === l.id ? ' choisi' : ''}" data-lien="${l.id}"><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="rv-lien-zone"/>` +
           `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="rv-lien-trait${wifi ? ' wifi' : ''}"/>`;
      // Adresse de l'interface de routeur, près du routeur
      for (const [r, o] of [[a, b], [b, a]]) if (r.type === 'routeur') {
        const i = interfaceDe(r, l); if (!i.ip) continue;
        // À 75 unités du centre du routeur (hors de sa boîte), sans dépasser le milieu de la liaison ; décalée
        // sur le côté pour ne pas couvrir le trait.
        const dx = o.x - r.x, dy = o.y - r.y, lg = Math.hypot(dx, dy) || 1, d = Math.min(Math.max(75, lg * 0.3), lg / 2);
        const xi = r.x + L / 2 + dx / lg * d + (Math.abs(dy) > Math.abs(dx) ? 8 : 0), yi = r.y + H / 2 + dy / lg * d - (Math.abs(dy) > Math.abs(dx) ? 0 : 8);
        s += `<text x="${xi}" y="${yi}" class="rv-ip-interface" text-anchor="${Math.abs(dy) > Math.abs(dx) ? 'start' : 'middle'}">${esc(i.ip)}</text>`;
      }
      s += '</g>';
    }
    for (const a of etat.appareils) {
      const d = TYPES[a.type];
      s += `<g class="rv-appareil${choix === a.id ? ' choisi' : ''}${departLien === a.id ? ' depart' : ''}" data-app="${a.id}" transform="translate(${a.x} ${a.y})" tabindex="0" role="button" aria-label="${esc(d.nom + ' ' + a.nom + ', ' + etiquetteIp(a))}">` +
           `<rect width="${L}" height="${H}" rx="10" fill="${d.couleur}" class="rv-boite"/>` +
           `<g transform="translate(24 ${H / 2})">${icone(a.type)}</g>` +
           // Nom entier, resserré s'il est long (place disponible : 54 unités à droite de l'icône), coupé au-delà de 14 caractères.
           `<text x="${L / 2 + 14}" y="${H / 2 + 5}" class="rv-nom" text-anchor="middle"${a.nom.length > 8 ? ' textLength="54" lengthAdjust="spacingAndGlyphs"' : ''}>` +
           `<title>${esc(a.nom)}</title>${esc(a.nom.length > 14 ? a.nom.slice(0, 13) + '…' : a.nom)}</text>` +
           `<text x="${L / 2}" y="${H + 16}" class="rv-ip" text-anchor="middle">${esc(etiquetteIp(a))}</text>` +
           (a.type === 'galaxia' && a.carte ? `<text x="${L / 2}" y="${H + 31}" class="rv-carte${configLive(a) ? ' en-marche' : ''}" text-anchor="middle">` +
             `${configLive(a) ? '▶ ' : ''}${esc(a.carte)}${a.carte === MON_ETIQUETTE ? ' (cet éditeur)' : ''}</text>` : '') + '</g>';
    }
    // Le calque des paquets survit au redessin (rafraîchissement périodique pendant une animation).
    const paquets = plan.querySelector('#rv-paquets');
    s += '<g id="rv-paquets"></g>';
    plan.innerHTML = s;
    if (paquets) plan.replaceChild(paquets, plan.querySelector('#rv-paquets'));
  }

  // ---------------------------------------------------------------- réglages
  const champ = (id, libelle, valeur, aide) => `<label class="rv-champ" for="${id}">${libelle}<input id="${id}" type="text" value="${esc(valeur || '')}" spellcheck="false" autocomplete="off">${aide ? `<small>${aide}</small>` : ''}</label>`;
  const valide = v => !v || versNombre(v) !== null;
  function reglages() {
    const zone = $('rv-reglages');
    const sel = choix && (app(choix) || lien(choix));
    if (!sel) {
      zone.innerHTML = mode === 'conception'
        ? '<p class="rv-titre">Réglages</p><p class="rv-aide">Cliquez sur un appareil ou un lien du plan pour le régler.</p>'
        : '<p class="rv-titre">Simulation</p><p class="rv-aide">Cliquez sur un appareil (Galaxia, ordinateur, serveur ou routeur) pour lui faire envoyer un ping ou une requête web.</p>';
      return;
    }
    if (sel.a) {   // lien
      const a = app(sel.a), b = app(sel.b);
      zone.innerHTML = `<p class="rv-titre">Liaison</p><p>${esc(a.nom)} ↔ ${esc(b.nom)}</p><p class="rv-aide">${a.type === 'galaxia' || b.type === 'galaxia' ? 'Sans fil (Wi-Fi) : la Galaxia n\'a pas de prise réseau.' : 'Filaire (câble réseau).'}</p>` +
        (mode === 'conception' ? '<button type="button" class="rv-danger" id="rv-suppr">Supprimer la liaison</button>' : '');
      if ($('rv-suppr')) $('rv-suppr').onclick = supprimerChoix;
      return;
    }
    const a = sel, d = TYPES[a.type];
    let h = `<p class="rv-titre">${esc(d.nom)}</p>` + champ('rv-nom', 'Nom', a.nom);
    if (mode === 'simulation') {
      h = `<p class="rv-titre">${esc(a.nom.startsWith(d.nom) ? a.nom : d.nom + ' ' + a.nom)}</p><p class="rv-aide">${esc(etiquetteIp(a))}</p>` +
        `<label class="rv-champ" for="rv-cmd">Envoyer<select id="rv-cmd"><option value="ping">un ping (question-réponse)</option><option value="web">une requête web (page d'un serveur)</option></select></label>` +
        champ('rv-dest', 'Vers l\'adresse IP', a._dernierDest || '') +
        '<button type="button" class="rv-primaire" id="rv-envoyer">Envoyer</button>';
      zone.innerHTML = h;
      $('rv-envoyer').onclick = () => { a._dernierDest = $('rv-dest').value.trim(); envoyer(a, $('rv-cmd').value, a._dernierDest); };
      $('rv-dest').onkeydown = e => { if (e.key === 'Enter') $('rv-envoyer').click(); };
      return;
    }
    if (a.type === 'galaxia') {
      const options = [...new Set(['Carte principale', 'Carte 1', 'Carte 2', MON_ETIQUETTE, ...Object.keys(cartes()), a.carte || ''])].filter(Boolean);
      h += `<label class="rv-champ" for="rv-carte">Programme exécuté<select id="rv-carte"><option value="">aucun (appareil du plan seulement)</option>` +
        options.map(o => `<option value="${esc(o)}"${o === a.carte ? ' selected' : ''}>${esc(o)}${o === MON_ETIQUETTE ? ' (cet éditeur)' : ''}${cartes()[o] ? ' · en marche' : ''}</option>`).join('') +
        '</select><small>Le programme de cette carte utilise cette Galaxia : ses blocs Réseau passent par le plan. « Carte 1 » et « Carte 2 » : multi-éditeur.</small></label>';
    }
    if (d.hote) {
      h += champ('rv-ip', 'Adresse IP', a.ip, 'ex. 192.168.1.10') + champ('rv-masque', 'Masque', a.masque, 'ex. 255.255.255.0') +
           champ('rv-passerelle', 'Passerelle', a.passerelle, 'adresse du routeur de son réseau');
      if (a.type === 'serveur') h += `<label class="rv-champ" for="rv-page">Page web servie<textarea id="rv-page" rows="3">${esc(a.page || '')}</textarea></label>`;
      if (liensDe(a).length > 1) h += '<p class="rv-alerte">Un hôte n\'a qu\'une carte réseau : seule sa première liaison est utilisée.</p>';
    } else if (a.type === 'routeur') {
      const ls = liensDe(a);
      h += '<p class="rv-sous">Interfaces (une par liaison)</p>' + (ls.length ? ls.map(l => {
        const i = interfaceDe(a, l), o = autreBout(l, a);
        return `<fieldset class="rv-interface"><legend>vers ${esc(o.nom)}</legend>` +
          champ('rv-if-ip-' + l.id, 'Adresse IP', i.ip) + champ('rv-if-m-' + l.id, 'Masque', i.masque) + '</fieldset>';
      }).join('') : '<p class="rv-aide">Reliez d\'abord le routeur à d\'autres appareils.</p>');
      h += '<p class="rv-sous">Table de routage</p><table class="rv-table"><thead><tr><th>Réseau</th><th>Masque</th><th>Routeur suivant</th><th></th></tr></thead><tbody>' +
        (a.routes || []).map((r, k) => `<tr><td><input aria-label="Réseau de la route ${k + 1}" data-route="${k}" data-c="reseau" value="${esc(r.reseau)}"></td>` +
          `<td><input aria-label="Masque de la route ${k + 1}" data-route="${k}" data-c="masque" value="${esc(r.masque)}"></td>` +
          `<td><input aria-label="Routeur suivant de la route ${k + 1}" data-route="${k}" data-c="via" value="${esc(r.via)}"></td>` +
          `<td><button type="button" data-suppr-route="${k}" aria-label="Supprimer la route ${k + 1}" title="Supprimer cette route">×</button></td></tr>`).join('') +
        '</tbody></table><button type="button" id="rv-ajout-route">Ajouter une route</button>' +
        '<p class="rv-aide">Les réseaux reliés directement n\'ont pas besoin de route.</p>';
    } else h += '<p class="rv-aide">Le commutateur relie les appareils d\'un même réseau local ; il n\'a pas d\'adresse IP.</p>';
    h += '<button type="button" class="rv-danger" id="rv-suppr">Supprimer l\'appareil</button>';
    zone.innerHTML = h;
    // Enregistrement à la volée
    const lier = (id, f) => { const e = $(id); if (e) e.oninput = () => { f(e.value.trim()); e.classList.toggle('invalide', id !== 'rv-nom' && id !== 'rv-page' && !valide(e.value.trim())); dessiner(); sauver(); }; };
    lier('rv-nom', v => { a.nom = v || d.nom; });
    lier('rv-ip', v => { a.ip = v; }); lier('rv-masque', v => { a.masque = v; }); lier('rv-passerelle', v => { a.passerelle = v; });
    lier('rv-page', v => { a.page = v; });
    if ($('rv-carte')) $('rv-carte').onchange = () => {
      // Une carte ne pilote qu'une Galaxia du plan.
      const v = $('rv-carte').value;
      for (const x of etat.appareils) if (x !== a && x.carte === v && v) x.carte = '';
      a.carte = v; dessiner(); sauver();
    };
    if (a.type === 'routeur') {
      for (const l of liensDe(a)) { lier('rv-if-ip-' + l.id, v => { interfaceDe(a, l).ip = v; }); lier('rv-if-m-' + l.id, v => { interfaceDe(a, l).masque = v; }); }
      zone.querySelectorAll('[data-route]').forEach(e => { e.oninput = () => { a.routes[+e.dataset.route][e.dataset.c] = e.value.trim(); e.classList.toggle('invalide', !valide(e.value.trim())); sauver(); }; });
      zone.querySelectorAll('[data-suppr-route]').forEach(e => { e.onclick = () => { a.routes.splice(+e.dataset.supprRoute, 1); reglages(); sauver(); }; });
      $('rv-ajout-route').onclick = () => { (a.routes = a.routes || []).push({ reseau: '', masque: '255.255.255.0', via: '' }); reglages(); sauver(); };
    }
    zone.querySelectorAll('input').forEach(e => { if (e.id && e.id !== 'rv-nom' && !valide(e.value.trim())) e.classList.add('invalide'); });
    $('rv-suppr').onclick = supprimerChoix;
  }

  // ---------------------------------------------------------------- actions de conception
  function ajouter(type) {
    const d = TYPES[type], n = etat.appareils.filter(a => a.type === type).length + 1;
    const cadre = vue.querySelector('.rv-plan-cadre');
    const a = { id: nouvelId('a'), type, nom: (type === 'galaxia' ? 'Galaxia ' : type === 'pc' ? 'PC ' : type === 'switch' ? 'Switch ' : type === 'routeur' ? 'Routeur ' : 'Serveur ') + n,
      x: Math.round(cadre.scrollLeft + 40 + (etat.appareils.length % 6) * 30), y: Math.round(cadre.scrollTop + 30 + (etat.appareils.length % 6) * 24) };
    if (d.hote) Object.assign(a, { ip: '', masque: '255.255.255.0', passerelle: '' });
    if (type === 'serveur') a.page = 'Bienvenue sur le serveur web !';
    if (type === 'routeur') Object.assign(a, { interfaces: {}, routes: [] });
    etat.appareils.push(a); choix = a.id;
    dessiner(); reglages(); sauver();
  }
  function relier(a, b) {
    if (a.id === b.id) return;
    if (etat.liens.some(l => (l.a === a.id && l.b === b.id) || (l.a === b.id && l.b === a.id))) { journal(`${a.nom} et ${b.nom} sont déjà reliés`, 'info'); return; }
    if (a.type === 'galaxia' && b.type === 'galaxia') { journal('deux Galaxia ne se relient pas directement : passez par un routeur ou un commutateur (point d\'accès Wi-Fi)', 'perdu'); return; }
    const l = { id: nouvelId('l'), a: a.id, b: b.id };
    etat.liens.push(l); choix = l.id;
    dessiner(); reglages(); sauver();
  }
  function supprimerChoix() {
    if (!choix) return;
    if (lien(choix)) etat.liens = etat.liens.filter(l => l.id !== choix);
    else {
      for (const r of etat.appareils) if (r.interfaces) for (const l of liensDe(app(choix) || {})) delete r.interfaces[l.id];
      etat.liens = etat.liens.filter(l => l.a !== choix && l.b !== choix);
      etat.appareils = etat.appareils.filter(a => a.id !== choix);
    }
    choix = null; dessiner(); reglages(); sauver();
  }

  // ---------------------------------------------------------------- simulation
  function journal(t, genre) {
    const li = document.createElement('li'); li.className = 'rv-j-' + (genre || 'info'); li.textContent = t;
    const ol = $('rv-journal'); ol.appendChild(li); li.scrollIntoView({ block: 'nearest' });
  }
  const pause = ms => new Promise(r => setTimeout(r, ms));
  const reduit = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Anime un paquet le long des appareils du chemin ; s'arrête en rouge sur l'appareil où il se perd.
  async function animer(chemin, genre, perdu) {
    const g = $('rv-paquets'); if (!g) return;
    const point = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    point.setAttribute('r', '9'); point.setAttribute('class', 'rv-paquet ' + genre);
    g.appendChild(point);
    const centre = id => { const a = app(id); return a ? [a.x + L / 2, a.y + H / 2] : [0, 0]; };
    let [x, y] = centre(chemin[0]);
    point.setAttribute('cx', x); point.setAttribute('cy', y);
    for (const id of chemin.slice(1)) {
      const [x2, y2] = centre(id), n = reduit() ? 1 : 14;
      for (let k = 1; k <= n; k++) { point.setAttribute('cx', x + (x2 - x) * k / n); point.setAttribute('cy', y + (y2 - y) * k / n); await pause(reduit() ? 120 : 28); }
      [x, y] = [x2, y2];
    }
    if (perdu) { point.setAttribute('class', 'rv-paquet perdu'); await pause(900); }
    else await pause(200);
    point.remove();
  }
  async function envoyer(src, cmd, dst) {
    if (animation) return;
    animation = true;
    const quoi = cmd === 'web' ? 'requête web' : 'ping';
    journal(`${src.nom} : ${quoi} vers ${dst || '(adresse vide)'}`, 'titre');
    try {
      const aller = acheminer(src, dst);
      aller.etapes.forEach(t => journal('aller · ' + t));
      await animer(aller.chemin, 'aller', !aller.ok);
      if (!aller.ok) { journal('paquet perdu : ' + aller.panne, 'perdu'); return; }
      const cible = aller.arrivee;
      if (cmd === 'web' && cible.type !== 'serveur') { journal(`${cible.nom} n'est pas un serveur web : la requête reste sans réponse`, 'perdu'); return; }
      const retour = cible === src ? { ok: true, chemin: [src.id], etapes: [] } : acheminer(cible, adresseRetour(src));
      retour.etapes.forEach(t => journal('retour · ' + t));
      await animer(retour.chemin, 'retour', !retour.ok);
      if (!retour.ok) { journal('réponse perdue : ' + retour.panne, 'perdu'); return; }
      journal(cmd === 'web' ? `réponse du serveur ${cible.nom} : « ${cible.page || ''} »` : `réponse de ${dst} reçue par ${src.nom} : la liaison fonctionne`, 'ok');
    } finally { animation = false; }
  }

  // ---------------------------------------------------------------- souris, clavier
  const pointPlan = e => { const r = plan.getBoundingClientRect(), vb = plan.viewBox.baseVal; return [(e.clientX - r.left) * vb.width / r.width, (e.clientY - r.top) * vb.height / r.height]; };
  plan.addEventListener('pointerdown', e => {
    const ga = e.target.closest('[data-app]'), gl = e.target.closest('[data-lien]');
    if (ga) {
      const a = app(ga.dataset.app);
      if (outil === 'relier' && mode === 'conception') {
        if (!departLien) { departLien = a.id; choix = a.id; journal(`liaison : ${a.nom} choisi, cliquez sur l'appareil à relier`, 'info'); }
        else { relier(app(departLien), a); departLien = null; }
        dessiner(); reglages(); return;
      }
      choix = a.id;
      if (mode === 'conception') { const [px, py] = pointPlan(e); glisse = { a, dx: px - a.x, dy: py - a.y, bouge: false }; plan.setPointerCapture(e.pointerId); }
      dessiner(); reglages(); return;
    }
    if (gl) { choix = gl.dataset.lien; dessiner(); reglages(); return; }
    choix = null; departLien = null; dessiner(); reglages();
  });
  plan.addEventListener('pointermove', e => {
    if (!glisse) return;
    const [px, py] = pointPlan(e);
    glisse.a.x = Math.max(0, Math.round(px - glisse.dx)); glisse.a.y = Math.max(0, Math.round(py - glisse.dy)); glisse.bouge = true;
    dessiner();
  });
  const fin = () => { if (glisse && glisse.bouge) sauver(); glisse = null; };
  plan.addEventListener('pointerup', fin); plan.addEventListener('pointercancel', fin);
  plan.addEventListener('keydown', e => {
    const ga = e.target.closest('[data-app]');
    if (ga && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choix = ga.dataset.app; reglages(); dessiner(); const f = plan.querySelector(`[data-app="${choix}"]`); if (f) f.focus(); }
  });
  vue.addEventListener('keydown', e => {
    if (e.key === 'Escape') { if (departLien) { departLien = null; dessiner(); } else fermer(); }
    if ((e.key === 'Delete' || e.key === 'Backspace') && mode === 'conception' && choix && !/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) { e.preventDefault(); supprimerChoix(); }
  });
  vue.querySelectorAll('[data-ajout]').forEach(b => { b.onclick = () => { if (mode === 'conception') ajouter(b.dataset.ajout); }; });
  $('rv-relier').onclick = () => {
    outil = outil === 'relier' ? null : 'relier'; departLien = null;
    $('rv-relier').setAttribute('aria-pressed', String(outil === 'relier'));
    $('rv-aide-palette').textContent = outil === 'relier' ? 'Cliquez sur un appareil, puis sur celui à relier. Échap annule.' : 'Cliquez sur un appareil pour l\'ajouter au plan, puis faites-le glisser.';
    dessiner();
  };
  vue.querySelectorAll('[data-mode]').forEach(b => { b.onclick = () => choisirMode(b.dataset.mode); });
  function choisirMode(m) {
    mode = m; outil = null; departLien = null;
    vue.classList.toggle('rv-simulation', m === 'simulation');
    vue.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === m)));
    $('rv-relier').setAttribute('aria-pressed', 'false');
    vue.querySelectorAll('.rv-palette button').forEach(b => { b.disabled = m === 'simulation'; });
    dessiner(); reglages();
  }
  $('rv-journal-effacer').onclick = () => { $('rv-journal').innerHTML = ''; };
  $('rv-fermer').onclick = () => fermer();
  $('rv-aide').onclick = () => { if (window.ouvrirPageAide) window.ouvrirPageAide('aide/vue-reseau.html', 'Aide : simulation de réseau'); };
  $('rv-vider').onclick = () => { if (!etat.appareils.length || confirm('Effacer tous les appareils du plan ?')) { etat = { appareils: [], liens: [] }; choix = null; dessiner(); reglages(); sauver(); } };
  $('rv-exemple').onclick = () => { if (!etat.appareils.length || confirm('Remplacer le plan par le réseau d\'exemple ?')) { etat = exemple(); choix = null; dessiner(); reglages(); sauver(); } };

  // ---------------------------------------------------------------- réseau d'exemple (4e / 3e)
  function exemple() {
    const e = { appareils: [], liens: [] };
    const A = (id, type, nom, x, y, plus) => { const a = Object.assign({ id, type, nom, x, y }, plus); e.appareils.push(a); return a; };
    const H = (ip, gw) => ({ ip, masque: '255.255.255.0', passerelle: gw });
    A('g1', 'galaxia', 'Galaxia 1', 60, 40, H('192.168.1.10', '192.168.1.1'));
    A('g2', 'galaxia', 'Galaxia 2', 60, 160, H('192.168.1.11', '192.168.1.1'));
    A('pc', 'pc', 'PC prof', 60, 280, H('192.168.1.20', '192.168.1.1'));
    A('sw', 'switch', 'Switch', 280, 160, {});
    const r = A('r1', 'routeur', 'Routeur', 480, 160, { interfaces: {}, routes: [] });
    A('sv', 'serveur', 'Serveur', 700, 160, Object.assign(H('10.0.0.5', '10.0.0.1'), { page: 'Météo du jour : soleil, 21 °C' }));
    const relie = (id, a, b) => e.liens.push({ id, a, b });
    relie('l1', 'g1', 'sw'); relie('l2', 'g2', 'sw'); relie('l3', 'pc', 'sw'); relie('l4', 'sw', 'r1'); relie('l5', 'r1', 'sv');
    r.interfaces = { l4: { ip: '192.168.1.1', masque: '255.255.255.0' }, l5: { ip: '10.0.0.1', masque: '255.255.255.0' } };
    return e;
  }

  // ---------------------------------------------------------------- ouverture, enregistrement
  let ouvreur = null;
  function ouvrir() {
    ouvreur = document.activeElement;
    if (!etat.appareils.length) etat = exemple();
    vue.hidden = false; document.body.classList.add('reseau-ouvert');
    dessiner(); reglages();
    $('rv-fermer').focus();
  }
  function fermer() {
    vue.hidden = true; document.body.classList.remove('reseau-ouvert');
    if (ouvreur && ouvreur.focus) ouvreur.focus();
  }
  // Le réseau est enregistré avec le programme (app.js : clé « reseau » du .json et de la sauvegarde automatique).
  let sauveEn = null;
  const sauver = () => { modifie = Date.now(); publier(); document.dispatchEvent(new Event('eb-reseau-change')); clearTimeout(sauveEn); sauveEn = setTimeout(() => window.EB_sauverTout && window.EB_sauverTout(), 300); };
  const copie = () => JSON.parse(JSON.stringify(etat, (k, v) => (k.startsWith('_') ? undefined : v)));
  // ================================================================ lot 2 : plan partagé, programmes EasyBloc
  // Chaque éditeur a une étiquette (multi-éditeur : « Carte 1 », « Carte 2 » ; sinon « Carte principale »). Une Galaxia
  // du plan associée à une étiquette est pilotée par le programme de cette carte : sa configuration réseau vient du
  // programme quand il tourne (annonces de reseau.js, EB_reseauCartes), ses messages sont acheminés par le plan.
  // L'éditeur qui détient le plan le publie (canal galaxia-plan-v1) ; le plan modifié le plus récemment fait foi.
  const PARAM = new URLSearchParams(location.search).get('editeur');
  const MON_ETIQUETTE = PARAM ? 'Carte ' + PARAM : 'Carte principale';
  const ID_EDITEUR = Math.random().toString(36).slice(2, 10);
  let modifie = 0;
  const plansRecus = {};
  let busPlan = null;
  try { busPlan = 'BroadcastChannel' in window ? new BroadcastChannel('galaxia-plan-v1') : null; } catch (e) { busPlan = null; }
  const cartes = () => (window.EB_reseauCartes ? window.EB_reseauCartes() : {});
  // Configuration réseau du programme qui pilote cette Galaxia, s'il tourne.
  function configLive(a) { return a.type === 'galaxia' && a.carte ? cartes()[a.carte] || null : null; }
  const lieUneCarte = e => e.appareils.some(a => a.type === 'galaxia' && a.carte);
  function publier() {
    if (!busPlan || !lieUneCarte(etat)) return;
    busPlan.postMessage({ type: 'plan', de: ID_EDITEUR, etat: copie(), t: modifie });
  }
  setInterval(publier, 2000);
  if (busPlan) busPlan.onmessage = ev => {
    const d = ev.data || {};
    if (d.type === 'plan' && d.de !== ID_EDITEUR) plansRecus[d.de] = { etat: d.etat, t: d.t, vu: Date.now(), de: d.de };
    if (d.type === 'anim' && d.proprio === ID_EDITEUR) animerPlan(d.chemin, d.ok);
  };
  // Plan qui pilote l'étiquette : le plus récemment modifié parmi le mien et ceux reçus depuis moins de 6 s.
  function planPour(etiquette) {
    const candidats = Object.values(plansRecus).filter(p => Date.now() - p.vu < 6000);
    if (lieUneCarte(etat)) candidats.push({ etat, t: modifie, de: ID_EDITEUR });
    const bons = candidats.filter(p => p.etat.appareils.some(a => a.type === 'galaxia' && a.carte === etiquette)).sort((x, y) => y.t - x.t);
    return bons.length ? { etat: bons[0].etat, proprio: bons[0].de } : null;
  }
  // Plan effectif : les Galaxia pilotées par un programme en marche prennent la configuration de ce programme.
  function effectif(e, moi, maConfig) {
    const c = JSON.parse(JSON.stringify(e)), live = Object.assign({}, cartes());
    if (moi) live[moi] = maConfig;
    for (const a of c.appareils) if (a.type === 'galaxia' && a.carte && live[a.carte]) {
      const k = live[a.carte];
      Object.assign(a, k.connecte ? { ip: k.ip, masque: k.masque, passerelle: k.passerelle } : { ip: '', masque: '', passerelle: '' });
    }
    return c;
  }
  function surEtat(e, f) { const avant = etat; etat = e; try { return f(); } finally { etat = avant; } }
  /** Message d'un programme : de la Galaxia pilotée par « moi » vers l'adresse « dst », aller seulement. */
  function acheminerProgramme(moi, maConfig, dst) {
    const p = planPour(moi); if (!p) return null;
    const e = effectif(p.etat, moi, maConfig), src = e.appareils.find(a => a.type === 'galaxia' && a.carte === moi);
    const res = surEtat(e, () => acheminer(src, dst));
    const cible = res.ok && res.arrivee;
    return Object.assign(res, { proprio: p.proprio, nomSource: src.nom, destCarte: cible && cible.type === 'galaxia' ? cible.carte || '' : null, nomArrivee: cible ? cible.nom : '' });
  }
  /** Requête web d'un programme vers un serveur du plan (désigné par son adresse IP ou son nom) : aller et retour. */
  function requeteWeb(moi, maConfig, hote) {
    const p = planPour(moi); if (!p) return null;
    const e = effectif(p.etat, moi, maConfig), src = e.appareils.find(a => a.type === 'galaxia' && a.carte === moi);
    const serveur = e.appareils.find(a => a.type === 'serveur' && (a.ip === hote || a.nom.toLowerCase() === String(hote).toLowerCase()));
    if (!serveur) return { ok: false, proprio: p.proprio, chemin: [src.id], etapes: [], panne: `aucun serveur du plan n'a l'adresse ou le nom « ${hote} » (exemple : http://${(e.appareils.find(a => a.type === 'serveur') || { ip: '10.0.0.5' }).ip})` };
    return surEtat(e, () => {
      const aller = acheminer(src, serveur.ip);
      if (!aller.ok) return Object.assign(aller, { proprio: p.proprio });
      const retour = acheminer(serveur, src.ip);
      return { ok: retour.ok, proprio: p.proprio, chemin: aller.chemin.concat(retour.chemin.slice(1)), etapes: aller.etapes.map(t => 'aller · ' + t).concat(retour.etapes.map(t => 'retour · ' + t)),
        panne: retour.ok ? '' : 'réponse perdue : ' + retour.panne, page: serveur.page || '', nomServeur: serveur.nom };
    });
  }
  // Paquet d'un programme : animé sur le plan de l'éditeur propriétaire s'il est ouvert, et écrit dans son journal.
  function animerPlan(chemin, ok) {
    if (vue.hidden || animation) return;
    if (!chemin.every(id => app(id))) return;
    animation = true;
    animer(chemin, 'aller', !ok).finally(() => { animation = false; });
  }
  setInterval(() => { if (!vue.hidden && !glisse && etat.appareils.some(a => a.carte)) dessiner(); }, 1500);

  // ================================================================ lot 3 : règles des exercices (js/exercices.js)
  // Une référence d'appareil est son nom (« Galaxia 3 ») ou « type:galaxia » (tous les appareils de ce type) ; une
  // destination peut aussi être une adresse IP. Règles : appareils_min {type: n}, ping {de, vers}, web {de, vers},
  // sans_conflit, carte_associee, page_sauf « texte » (page d'un serveur modifiée), tous [...], ou [...].
  const appareilsDe = ref => String(ref).startsWith('type:') ? etat.appareils.filter(a => a.type === String(ref).slice(5)) : etat.appareils.filter(a => a.nom === ref);
  const ipsDe = ref => versNombre(ref) !== null ? [String(ref)] : appareilsDe(ref).map(adresseRetour).filter(Boolean);
  function allerRetour(src, dst, web) {
    const aller = acheminer(src, dst);
    if (!aller.ok || (web && aller.arrivee.type !== 'serveur')) return false;
    return aller.arrivee === src || acheminer(aller.arrivee, adresseRetour(src)).ok;
  }
  function verifier(r) {
    if (!r) return false;
    if (r.tous) return r.tous.every(verifier);
    if (r.ou) return r.ou.some(verifier);
    if (r.appareils_min) return Object.entries(r.appareils_min).every(([t, n]) => etat.appareils.filter(a => a.type === t).length >= n);
    if (r.ping || r.web) {
      const q = r.ping || r.web;
      return appareilsDe(q.de).some(src => ipsDe(q.vers).some(ip => ip !== adresseRetour(src) && allerRetour(src, ip, !!r.web)));
    }
    if (r.sans_conflit) {
      const ips = etat.appareils.flatMap(a => adressesDe(a).map(x => x.ip));
      return ips.length > 0 && new Set(ips).size === ips.length;
    }
    if (r.carte_associee) return etat.appareils.some(a => a.type === 'galaxia' && a.carte);
    if (r.page_sauf !== undefined) return etat.appareils.some(a => a.type === 'serveur' && (a.page || '').trim() && (a.page || '').trim() !== r.page_sauf);
    return false;
  }

  window.EB_reseauVue = {
    verifier,
    ouvrir, fermer,
    etat: () => (etat.appareils.length ? copie() : null),
    restaurer(d) {
      etat = d && Array.isArray(d.appareils) ? { appareils: d.appareils, liens: d.liens || [] } : { appareils: [], liens: [] };
      choix = null; modifie = 1; publier(); if (!vue.hidden) { dessiner(); reglages(); }
    },
    // ---- lot 2 : programmes EasyBloc reliés au plan (appelé par reseau.js)
    etiquette: MON_ETIQUETTE,
    planPour, acheminerProgramme, requeteWeb, animerProgramme: (chemin, ok, proprio) => {
      if (proprio === ID_EDITEUR) animerPlan(chemin, ok);
      else if (busPlan) busPlan.postMessage({ type: 'anim', proprio, chemin, ok });
    },
    rafraichir: () => { if (!vue.hidden && !glisse) dessiner(); },
    // essais automatiques
    acheminer: (nomSrc, dst) => { const a = etat.appareils.find(x => x.nom === nomSrc); return a ? acheminer(a, dst) : null; },
    envoyer: (nomSrc, cmd, dst) => { const a = etat.appareils.find(x => x.nom === nomSrc); return a ? envoyer(a, cmd, dst) : null; },
    exemple,
  };
  const bouton = $('btn-reseau'); if (bouton) bouton.addEventListener('click', ouvrir);
  const boutonMenu = $('reseau-menu-btn'); if (boutonMenu) boutonMenu.addEventListener('click', ouvrir);
})();
