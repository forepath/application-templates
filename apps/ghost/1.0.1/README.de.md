# Ghost

Ghost ist eine Publikationsplattform für Blogs, Magazine und Newsletter mit Mitgliedschaften.

**Erste Schritte.** Melden Sie sich unter `/ghost` mit E-Mail-Adresse und Passwort aus den Ausgaben an.

**E-Mail.** Anmeldelinks für Mitglieder und Einladungen brauchen den SMTP-Server in den erweiterten Einstellungen.
Massen-Newsletter brauchen zusätzlich ein Mailgun-Konto, das Sie in Ghost eintragen.

**Was erhalten bleibt.** Bilder, Themes und andere Dateien liegen im Volume `content`, Beiträge und Einstellungen in
MySQL (Ghost unterstützt keine andere Datenbank). MySQL ist enthalten oder kommt aus einer installierten
MySQL-Anwendung dieses Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: MIT (Ghost).
