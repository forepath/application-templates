# FreshRSS

FreshRSS sammelt Nachrichten-Feeds, Blogs und Podcasts an einem Ort, für eine oder mehrere Personen.

**Erste Schritte.** Melden Sie sich mit dem Administrator aus den Ausgaben an und fügen Sie Ihre Feeds hinzu. Feeds
werden alle 20 Minuten abgerufen.

**Mobile Apps.** Apps mit der Schnittstelle von Google Reader oder Fever verbinden sich mit `/api/greader.php`; legen
Sie vorher in Ihrem Profil ein API-Passwort fest.

**Was erhalten bleibt.** Feeds, Artikel, Benutzer und Einstellungen liegen im Volume `data`, Erweiterungen in
`extensions`.

TLS endet am gemeinsamen Ingress.

Lizenz: AGPL-3.0 (FreshRSS).
