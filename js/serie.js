// serie.js : liaison USB avec la Galaxia par Web Serial (Chrome ou Edge).
// Téléversement : interruption du programme (Ctrl-C), mode « REPL brut » (Ctrl-A),
// écriture de code.py par morceaux, puis redémarrage logiciel (Ctrl-D).
// L'éditeur officiel écrit lui aussi le programme dans code.py.
'use strict';

(function () {
  const CTRL_A = '\x01', CTRL_B = '\x02', CTRL_C = '\x03', CTRL_D = '\x04';
  const enc = new TextEncoder();
  let port = null, lecteur = null, ecrivain = null;
  let tampon = '', silencieux = false;
  const pause = ms => new Promise(r => setTimeout(r, ms));
  const log = (t, k) => window.EB_console && window.EB_console(t, k);

  const disponible = () => 'serial' in navigator;

  async function boucleLecture() {
    const dec = new TextDecoder();
    while (port && port.readable) {
      lecteur = port.readable.getReader();
      try {
        for (;;) {
          const { value, done } = await lecteur.read();
          if (done) break;
          const t = dec.decode(value, { stream: true });
          tampon += t;
          if (tampon.length > 20000) tampon = tampon.slice(-10000);
          if (!silencieux) log(t, 'carte');
        }
      } catch (e) {
        log('\nLiaison interrompue : ' + e.message + '\n', 'erreur');
        break;
      } finally { lecteur.releaseLock(); lecteur = null; }
    }
    await deconnecter(true);
  }

  async function connecter() {
    if (!disponible()) { log('Web Serial est indisponible : utilisez Chrome ou Edge sur ordinateur.\n', 'erreur'); return false; }
    if (port) return true;
    try {
      port = await navigator.serial.requestPort();
      await port.open({ baudRate: 115200 });
    } catch (e) {
      port = null;
      if (e.name !== 'NotFoundError') log('Connexion impossible : ' + e.message + '\n', 'erreur');
      return false;
    }
    ecrivain = port.writable.getWriter();
    majEtat();
    log('Carte connectée.\n', 'info');
    boucleLecture();
    return true;
  }

  async function deconnecter(silence) {
    const p = port; if (!p) return;
    port = null;
    try { if (lecteur) await lecteur.cancel(); } catch (e) { /* déjà fermé */ }
    try { if (ecrivain) { ecrivain.releaseLock(); ecrivain = null; } } catch (e) { /* idem */ }
    try { await p.close(); } catch (e) { /* idem */ }
    majEtat();
    if (!silence) log('Carte déconnectée.\n', 'info');
  }

  async function envoyer(texte) {
    if (!ecrivain) throw new Error('carte non connectée');
    await ecrivain.write(enc.encode(texte));
  }

  async function attendreTexte(motif, delai) {
    const fin = Date.now() + delai;
    while (Date.now() < fin) {
      if (tampon.includes(motif)) return true;
      await pause(20);
    }
    return false;
  }

  // Exécute une commande en REPL brut et renvoie la sortie (erreur levée si la carte en signale une).
  async function executerBrut(cmd) {
    tampon = '';
    await envoyer(cmd);
    await envoyer(CTRL_D);
    if (!await attendreTexte('\x04>', 8000)) throw new Error('la carte ne répond pas');
    const parties = tampon.split('\x04');
    if (parties[1] && parties[1].trim()) throw new Error(parties[1].trim().split('\n').pop());
    return parties[0];
  }

  async function televerser(code) {
    if (!port && !await connecter()) return false;
    const barre = window.EB_progression || (() => {});
    silencieux = true;
    try {
      log('Téléversement…\n', 'info');
      barre(5);
      await envoyer('\r' + CTRL_C); await pause(120); await envoyer(CTRL_C); await pause(200);
      tampon = '';
      await envoyer('\r' + CTRL_A);
      if (!await attendreTexte('raw REPL', 3000)) throw new Error("la carte n'est pas passée en mode d'écriture (REPL brut)");
      await attendreTexte('>', 1000);
      barre(15);
      await executerBrut("f = open('code.py', 'w')");
      const morceaux = [];
      for (let i = 0; i < code.length; i += 200) morceaux.push(code.slice(i, i + 200));
      for (let i = 0; i < morceaux.length; i++) {
        // JSON.stringify produit un littéral de chaîne que Python accepte tel quel.
        await executerBrut('f.write(' + JSON.stringify(morceaux[i]) + ')');
        barre(15 + Math.round(75 * (i + 1) / morceaux.length));
      }
      await executerBrut('f.close()');
      await envoyer(CTRL_B); await pause(150);
      silencieux = false;
      log('Programme enregistré dans code.py. Redémarrage de la carte…\n', 'info');
      await envoyer(CTRL_D);
      barre(100);
      return true;
    } catch (e) {
      silencieux = false;
      try { await envoyer(CTRL_B); } catch (_) { /* rien */ }
      log('Échec du téléversement : ' + e.message + '\n', 'erreur');
      barre(0);
      return false;
    } finally { silencieux = false; setTimeout(() => barre(null), 1200); }
  }

  async function interrompre() { if (port) await envoyer('\r' + CTRL_C); }
  async function envoyerLigne(t) { if (port) await envoyer(t + '\r'); }

  function majEtat() {
    document.body.classList.toggle('carte-connectee', !!port);
    const el = document.getElementById('etat-carte');
    if (el) el.textContent = port ? 'Carte connectée' : 'Carte non connectée';
  }

  if (disponible()) navigator.serial.addEventListener('disconnect', e => { if (port && e.target === port) deconnecter(); });

  window.EB_serie = { disponible, connecter, deconnecter, televerser, interrompre, envoyerLigne, connectee: () => !!port };
})();
