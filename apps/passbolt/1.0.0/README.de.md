# Passbolt

Passbolt ist ein Passwortmanager für Teams. Passwörter werden im Browser verschlüsselt und mit einzelnen Personen oder
Gruppen geteilt.

**Erste Schritte.** Das Log des Containers `setup` (Add-on Container) enthält den persönlichen Link für den ersten
Administrator. Öffnen Sie ihn in einem Browser mit der Passbolt-Erweiterung und wählen Sie Ihre Passphrase. Bis dahin
zeigt jede Bereitstellung den Link erneut an. Bewahren Sie das Wiederherstellungskit auf: Einen verlorenen Schlüssel
kann niemand wiederherstellen.

**E-Mail.** Passbolt lädt Personen per E-Mail ein und stellt Konten so wieder her. Tragen Sie Ihren SMTP-Server in den
Einstellungen ein.

**Was erhalten bleibt.** Der Serverschlüssel liegt im Volume `gpg`, die Schlüssel der Schnittstelle in `jwt`, alles
andere in MariaDB. Alle drei gehören zusammen in ein Backup. MariaDB ist enthalten oder kommt aus einer installierten
MariaDB-Anwendung dieses Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: AGPL-3.0 (Passbolt).
