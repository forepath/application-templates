# HedgeDoc

HedgeDoc ist ein Editor für Markdown-Notizen, Diagramme und Präsentationen, an denen mehrere Personen gleichzeitig
schreiben.

**Erste Schritte.** Melden Sie sich mit E-Mail-Adresse und Passwort aus den Ausgaben an. Weitere Konten: Erlauben Sie
die Registrierung in den Einstellungen oder führen Sie im Terminal des Containers `bin/manage_users --add
name@example.com` aus.

**Was erhalten bleibt.** Notizen liegen in PostgreSQL, hochgeladene Bilder im Volume `uploads`. PostgreSQL ist
enthalten oder kommt aus einer installierten PostgreSQL-Anwendung dieses Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: AGPL-3.0 (HedgeDoc).
