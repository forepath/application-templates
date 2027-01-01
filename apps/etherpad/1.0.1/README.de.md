# Etherpad

Etherpad ist ein Texteditor für Gruppen: Alle öffnen dieselbe Adresse und schreiben gleichzeitig, jede Person in ihrer
eigenen Farbe.

**Erste Schritte.** Geben Sie auf der Startseite einen Namen für ein neues Pad ein und teilen Sie die Adresse. Die
Verwaltung unter `/admin` braucht den Benutzer `admin` und das Passwort aus den Ausgaben.

**Zugriff.** Pads sind für alle offen, die ihren Namen kennen. Mit „Anmeldung nötig“ braucht jedes Pad die Benutzer
`admin` oder `user` aus den Ausgaben.

**Was erhalten bleibt.** Pads liegen in PostgreSQL, Plugins im Volume `plugins`. PostgreSQL ist enthalten oder kommt
aus einer installierten PostgreSQL-Anwendung dieses Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: Apache-2.0 (Etherpad).
