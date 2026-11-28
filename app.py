"""Serveur local d'EasyBloc Galaxia.

Sert ce dossier sur http://localhost:8031 sans mise en cache (sinon le navigateur
ressert d'anciens fichiers apres une modification) et ouvre le navigateur.
Web Serial exige Chrome ou Edge et une page servie en http://localhost.
"""
import http.server
import os
import socketserver
import sys
import threading
import webbrowser

PORT = int(os.environ.get("EASYBLOC_PORT", 8031))


class Gestionnaire(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
                      ".js": "text/javascript", ".json": "application/json", ".woff2": "font/woff2"}

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

    def log_message(self, *args):
        pass


class Serveur(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


def main():
    dossier = sys._MEIPASS if getattr(sys, "frozen", False) else os.path.dirname(os.path.abspath(__file__))
    os.chdir(dossier)
    try:
        serveur = Serveur(("127.0.0.1", PORT), Gestionnaire)
    except OSError:
        print(f"Le port {PORT} est deja utilise : EasyBloc Galaxia tourne peut-etre deja.")
        webbrowser.open(f"http://localhost:{PORT}/")
        return
    url = f"http://localhost:{PORT}/"
    print(f"EasyBloc Galaxia : {url}  (fermer cette fenetre arrete le serveur)")
    if "--sans-navigateur" not in sys.argv:
        threading.Timer(0.5, lambda: webbrowser.open(url)).start()
    try:
        serveur.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
