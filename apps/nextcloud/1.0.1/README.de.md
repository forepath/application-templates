# Nextcloud

Nextcloud 35 (Apache), die Plattform für Dateien, Freigaben, Kalender und Kontakte, erweiterbar mit Apps wie Talk,
Office und Deck. Die Installation läuft von selbst: Der Administrator (`ADMIN_USER`, `ADMIN_PASSWORD`) wird beim ersten
Start angelegt, was einige Minuten dauert. Melden Sie sich unter der Webadresse an und ändern Sie das Passwort; das
Passwort im Store gilt nur für die Installation.

Hintergrundaufgaben laufen alle fünf Minuten in einem zweiten Container (Cron), Wartungsaufgaben nachts. Valkey dient
als Cache und für Dateisperren; PostgreSQL und Valkey sind enthalten oder kommen aus installierten Anwendungen dieses
Dienstes. Dateien liegen im Volume der Installation. Die Desktop- und Mobil-Apps verbinden sich mit der Webadresse
(`WEBDAV_URL` für andere WebDAV-Clients).

Lizenz: GNU Affero General Public License v3.0 oder später.
