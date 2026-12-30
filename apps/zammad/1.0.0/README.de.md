# Zammad

Zammad sammelt Anfragen aus E-Mail, Webformular, Chat und Telefon als Tickets und verteilt sie im Team.

**Erste Schritte.** Der erste Start richtet die Datenbank ein, das dauert mehrere Minuten. Melden Sie sich mit
E-Mail-Adresse und Passwort aus den Ausgaben an und verbinden Sie Ihr Postfach unter Kanäle, E-Mail.

**Suche.** Tickets werden in der Datenbank gesucht. Die Volltextsuche in Anhängen braucht Elasticsearch, das wegen
seiner Lizenz nicht enthalten ist.

**Was erhalten bleibt.** Tickets, Anhänge und Einstellungen liegen in PostgreSQL, Dateien bei geänderter
Speichereinstellung im Volume `storage`. PostgreSQL ist enthalten oder kommt aus einer installierten
PostgreSQL-Anwendung dieses Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: AGPL-3.0 (Zammad).
