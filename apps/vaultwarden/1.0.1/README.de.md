# Vaultwarden

Vaultwarden 1.38, ein schlanker Server für die Bitwarden-Passwortmanager-Apps, Browsererweiterungen und die CLI
(tragen Sie die Webadresse in den Apps als selbst gehostete Server-URL ein). Tresore werden auf den Clients
Ende-zu-Ende verschlüsselt; der Server speichert sie in seiner eingebauten Datenbank im Volume der Installation. Die
Live-Synchronisierung (WebSockets) läuft über den Hostnamen.

Nach der Installation ist die Registrierung erlaubt: Legen Sie Ihre Konten sofort an und schalten Sie die Registrierung
dann im Store ab. Über die Admin-Seite (`ADMIN_URL`, Anmeldung mit `ADMIN_TOKEN`) laden Sie Benutzer ein, richten SMTP
für Einladungen und Zwei-Faktor-E-Mails ein und verwalten Organisationen. Auf der Admin-Seite gespeicherte
Einstellungen haben Vorrang vor den Werten im Store. Vaultwarden weist im Log darauf hin, dass das Admin-Token nicht
gehasht ist: Es ist ein langer Zufallswert, den nur der Store Ihnen zeigt.

Vaultwarden ist ein unabhängiges Projekt und nicht mit Bitwarden, Inc. verbunden.

Lizenz: GNU Affero General Public License v3.0.
