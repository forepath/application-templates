# Healthchecks

Healthchecks überwacht regelmäßige Aufgaben: Jede Aufgabe ruft nach dem Ende ihre eigene Adresse auf, und Sie werden
benachrichtigt, wenn der Aufruf ausbleibt.

**Erste Schritte.** Melden Sie sich mit E-Mail-Adresse und Passwort aus den Ausgaben an, legen Sie eine Prüfung an und
ergänzen Sie deren Adresse in Ihrem Cronjob, zum Beispiel `curl -fsS https://ihre-adresse/ping/UUID`.
Benachrichtigungen per E-Mail brauchen den SMTP-Server in den erweiterten Einstellungen; Webhooks, ntfy, Matrix und
andere funktionieren ohne ihn.

**Was erhalten bleibt.** Alles liegt in PostgreSQL. PostgreSQL ist enthalten oder kommt aus einer installierten
PostgreSQL-Anwendung dieses Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: BSD-3-Clause (Healthchecks).
