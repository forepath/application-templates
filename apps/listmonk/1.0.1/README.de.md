# listmonk

listmonk verwaltet Abonnenten, Listen und Kampagnen und versendet Newsletter über Ihren Mailserver.

**Erste Schritte.** Melden Sie sich mit dem Administrator aus den Ausgaben an und tragen Sie Ihren Mailserver unter
Settings, SMTP ein. Vorher versendet listmonk nichts.

**Was erhalten bleibt.** Abonnenten, Kampagnen und Einstellungen liegen in PostgreSQL, hochgeladene Dateien im Volume
`uploads`. PostgreSQL ist enthalten oder kommt aus einer installierten PostgreSQL-Anwendung dieses Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: AGPL-3.0 (listmonk).
