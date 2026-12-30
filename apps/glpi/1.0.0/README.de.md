# GLPI

GLPI verwaltet Tickets, Geräte, Software, Verträge und Benutzer einer IT-Abteilung.

**Erste Schritte.** Der erste Start richtet die Datenbank ein, das dauert einige Minuten. Melden Sie sich mit dem
Administrator aus den Ausgaben an. Die Standardkonten von GLPI (`glpi`, `tech`, `normal`, `post-only`) sind
deaktiviert.

**Was erhalten bleibt.** Dokumente, Konfiguration und Plugins aus dem Marktplatz liegen im Volume `data`, von Hand
installierte Plugins in `plugins`, alles andere in MariaDB. Der Schlüssel für gespeicherte Passwörter liegt in `data`:
Sichern Sie beide zusammen. MariaDB ist enthalten oder kommt aus einer installierten MariaDB-Anwendung dieses
Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: GPL-3.0-or-later (GLPI).
