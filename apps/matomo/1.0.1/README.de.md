# Matomo

Matomo wertet Besuche Ihrer Websites aus; die Daten bleiben auf Ihrem Server.

**Erste Schritte.** Öffnen Sie die Adresse direkt nach der Installation und schließen Sie die Einrichtung ab: Die
Datenbank ist bereits eingetragen, Sie legen den Administrator und die erste Website an. Bis dahin könnte das jeder
tun, der die Adresse kennt.

**Was erhalten bleibt.** Die Anwendung mit Plugins und Konfiguration liegt im Volume `data`, Besuche und Berichte in
MariaDB. Berichte bereitet der Container `archive` stündlich vor. Matomo selbst aktualisieren Sie in seiner
Verwaltung; eine neue Version der Vorlage aktualisiert PHP und den Webserver. MariaDB ist enthalten oder kommt aus
einer installierten MariaDB-Anwendung dieses Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: GPL-3.0-or-later (Matomo).
