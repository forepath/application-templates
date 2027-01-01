# Forgejo

Forgejo ist eine Plattform für Git-Repositorys mit Issues, Pull Requests, Releases, Paketen und Wiki. Es ist der
Community-Fork von Gitea.

**Erste Schritte.** Melden Sie sich mit dem Administrator aus den Ausgaben an. Git funktioniert über HTTPS und SSH;
der SSH-Port steht in den Klon-Adressen. Automatisierung (Actions) braucht einen Runner, den Sie auf einem anderen
Server einrichten.

**Was erhalten bleibt.** Repositorys, Uploads, Pakete und die Konfiguration liegen im Volume `data`, alles andere in
PostgreSQL. PostgreSQL ist enthalten oder kommt aus einer installierten PostgreSQL-Anwendung dieses Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: GPL-3.0-or-later (Forgejo).
