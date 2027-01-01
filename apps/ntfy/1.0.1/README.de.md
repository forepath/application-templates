# ntfy

ntfy sendet Push-Benachrichtigungen an Handys und Browser. Skripte und Anwendungen senden mit einer einfachen
HTTP-Anfrage.

**Erste Schritte.** Melden Sie sich mit dem Administrator aus den Ausgaben an, in der Weboberfläche und in der
ntfy-App (Ihren Server als Standardserver eintragen). Beispiel: `curl -u admin:PASSWORT -d "Backup fertig"
https://ihre-adresse/backups`.

**Zugriff.** Nur angemeldete Benutzer lesen und schreiben Themen, solange Sie in den Einstellungen nichts anderes
wählen. Weitere Benutzer legt der Administrator im Terminal des Containers mit `ntfy user add NAME` und `ntfy access
NAME THEMA rw` an.

**Was erhalten bleibt.** Benutzer, Zugriffsregeln, zwischengespeicherte Nachrichten und Anhänge liegen im Volume
`data`.

TLS endet am gemeinsamen Ingress.

Lizenz: Apache-2.0 (ntfy).
