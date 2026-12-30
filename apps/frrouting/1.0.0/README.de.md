# FRRouting (BGP)

FRRouting tauscht Routen zwischen Ihren Routern, Firewalls und Servern über BGP aus. Diese Anwendung ist der zentrale
Punkt, mit dem sich die anderen verbinden: als Route-Reflector im eigenen Netzwerk oder als Route-Server zwischen
mehreren Netzwerken.

**Erste Schritte.** Tragen Sie Ihre AS-Nummer, das Netzwerk der Router, die sich verbinden dürfen, und das Passwort
ein. Richten Sie diesen Server auf den Routern als BGP-Nachbar ein, mit demselben Passwort. Die Rolle wird beim ersten
Start festgelegt.

**Konfiguration ändern.** Öffnen Sie das Terminal des Containers, starten Sie `vtysh`, geben Sie `configure terminal`
ein, ändern Sie die Einstellungen und speichern Sie sie mit `write memory`. `show bgp summary` listet die verbundenen
Router auf.

**Was es nicht macht.** Es leitet keinen Datenverkehr weiter und ändert die Routen dieses Servers nicht: Dafür braucht
es keine zusätzlichen Rechte. Für die Routen Ihrer Server gibt es die Add-ons Netzwerk und Interconnect.

**Port.** Router verbinden sich mit dem TCP-Port 179. Veröffentlichen Sie ihn auf einer privaten Adresse oder über
einen Interconnect; im Internet nur mit einer Firewall, die allein Ihre Router zulässt.

**Was erhalten bleibt.** Die Konfiguration liegt im Volume `config`.

TLS endet am gemeinsamen Ingress.

Lizenz: GPL-2.0-or-later (FRRouting).
