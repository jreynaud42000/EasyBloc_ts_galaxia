import network
import time
import socket
from thingz import temperature

_wifi = network.WLAN(network.STA_IF)
def connecter_wifi(ssid, mot_de_passe, delai=10):
    _wifi.active(True)
    if not _wifi.isconnected():
        _wifi.connect(ssid, mot_de_passe)
        debut = time.time()
        while not _wifi.isconnected() and time.time() - debut < delai:
            time.sleep(0.2)
    return _wifi.isconnected()

_point_acces = None
def interface_active():
    # La carte en point d'acces repond par cette interface, sinon par son Wi-Fi client.
    if _point_acces and not _wifi.isconnected():
        return _point_acces
    return _wifi
def creer_point_acces(ssid, mot_de_passe):
    global _point_acces
    _point_acces = network.WLAN(network.AP_IF)
    _point_acces.active(True)
    _point_acces.config(essid=ssid, password=mot_de_passe, authmode=3)
def info_reseau(quoi):
    i = interface_active()
    if quoi == "mac":
        return ":".join("%02X" % o for o in i.config("mac"))
    return i.ifconfig()[1 if quoi == "masque" else 2]

message_reseau = ""
expediteur_reseau = ""
_udp = None
def prise_udp():
    global _udp
    if _udp is None:
        _udp = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        _udp.bind(("0.0.0.0", 5005))
        _udp.setblocking(False)
    return _udp
def envoyer_reseau(message, ip):
    prise_udp().sendto(str(message).encode(), (str(ip), 5005))
def recevoir_reseau():
    global message_reseau, expediteur_reseau
    try:
        donnees, origine = prise_udp().recvfrom(256)
    except OSError:
        return False
    message_reseau = donnees.decode()
    expediteur_reseau = origine[0]
    return True

# Au démarrage
connecter_wifi(str('Labo-Techno'), str('mot de passe'))

# Répéter indéfiniment
while True:
    envoyer_reseau(temperature(), '192.168.1.11')
    time.sleep(5)
