# LibreNMS

LibreNMS findet Router, Switches, Firewalls und Server in Ihrem Netzwerk, zeichnet Ports, Datenverkehr und Zustand auf
und sendet Alarme.

**Erste Schritte.** Melden Sie sich mit dem Administrator aus den Ausgaben an und fügen Sie unter Devices das erste
Gerät hinzu. Das Gerät muss SNMP-Abfragen dieses Servers beantworten; verwenden Sie SNMP Version 3, wo immer das Gerät
es kann, denn die Versionen 1 und 2c sind nicht verschlüsselt.

**Geräte erreichen.** Geräte hinter einem Router erreichen Sie über einen Interconnect oder das Add-on Netzwerk.
Öffnen Sie SNMP nicht zum Internet.

**Was erhalten bleibt.** Graphen, Plugins und Ihre eigene Konfiguration liegen im Volume `data`, Geräte, Ereignisse
und Alarme in MariaDB. MariaDB ist enthalten oder kommt aus einer installierten MariaDB-Anwendung dieses Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: GPL-3.0-or-later (LibreNMS).
