# Joomla

Joomla ist ein Content-Management-System für Websites, Portale und Communitys mit vielen Erweiterungen und Templates.

**Erste Schritte.** Die Website wird beim ersten Start installiert. Melden Sie sich unter `/administrator` mit dem
Administrator aus den Ausgaben an. Tragen Sie Ihren Mailserver unter System, Konfiguration, Server ein.

**Was erhalten bleibt.** Alle Dateien (Erweiterungen, Templates, Medien, Konfiguration) liegen im Volume `data`, die
Inhalte in MariaDB. Joomla selbst aktualisieren Sie in seiner Verwaltung unter System, Aktualisieren; eine neue
Version der Vorlage aktualisiert PHP und den Webserver. MariaDB ist enthalten oder kommt aus einer installierten
MariaDB-Anwendung dieses Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: GPL-2.0-or-later (Joomla).
