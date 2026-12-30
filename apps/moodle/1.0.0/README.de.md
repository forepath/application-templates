# Moodle

Moodle ist eine Lernplattform für Schulen, Hochschulen und Unternehmen: Kurse, Aufgaben, Tests, Foren und Zertifikate.

**Erste Schritte.** Der erste Start richtet die Plattform ein, das dauert einige Minuten. Melden Sie sich mit dem
Administrator aus den Ausgaben an. E-Mails brauchen den SMTP-Server in den erweiterten Einstellungen.

**Was erhalten bleibt.** Moodle mit seinen Plugins liegt im Volume `html`, Uploads und Kursdateien in `moodledata`,
alles andere in PostgreSQL. Geplante Aufgaben laufen im Container. PostgreSQL ist enthalten oder kommt aus einer
installierten PostgreSQL-Anwendung dieses Dienstes.

Moodle veröffentlicht kein fertiges Image für den Produktivbetrieb. Diese Vorlage verwendet das Community-Image
`erseco/alpine-moodle` (MIT) in einer festen Version.

TLS endet am gemeinsamen Ingress.

Lizenz: GPL-3.0-or-later (Moodle).
