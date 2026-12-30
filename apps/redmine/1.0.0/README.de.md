# Redmine

Redmine verwaltet Projekte mit Tickets, Rollen, Gantt-Diagramm, Kalender, Wiki, Foren und Zeiterfassung.

**Erste Schritte.** Melden Sie sich als `admin` mit dem Passwort aus den Ausgaben an. E-Mails brauchen den SMTP-Server
in den erweiterten Einstellungen.

**Plugins und Themes.** Legen Sie sie in den Volumes `plugins` und `themes` ab und stellen Sie die Installation erneut
bereit; Änderungen an der Datenbank werden bei jedem Start ausgeführt.

**Was erhalten bleibt.** Dateien liegen im Volume `files`, alles andere in PostgreSQL. PostgreSQL ist enthalten oder
kommt aus einer installierten PostgreSQL-Anwendung dieses Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: GPL-2.0-or-later (Redmine).
