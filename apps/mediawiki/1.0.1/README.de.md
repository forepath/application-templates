# MediaWiki

MediaWiki ist die Software hinter Wikipedia: verlinkte Seiten mit Versionsgeschichte, Diskussionen und Rechten.

**Erste Schritte.** Melden Sie sich mit dem Administrator aus den Ausgaben an. Unter „Zugriff“ in den Einstellungen
legen Sie fest, wer lesen und bearbeiten darf.

**Eigene Konfiguration.** Ergänzen Sie Einstellungen in der Datei `custom.php` im Volume `config` (`/data/custom.php`
im Container). Weitere Erweiterungen legen Sie in `/data/extensions` ab und laden sie dort, zum Beispiel
`wfLoadExtension( 'Name', '/data/extensions/Name/extension.json' );`.

**Was erhalten bleibt.** Konfiguration und Erweiterungen liegen im Volume `config`, Uploads in `images`, Seiten in
MariaDB. Jeder Start bringt die Datenbank auf den Stand der Software. MariaDB ist enthalten oder kommt aus einer
installierten MariaDB-Anwendung dieses Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: GPL-2.0-or-later (MediaWiki).
