# EspoCRM

EspoCRM verwaltet Firmen, Kontakte, Verkaufschancen, Aktivitäten, E-Mails und Supportfälle. Felder und Ansichten
passen Sie in der Verwaltung an.

**Erste Schritte.** Melden Sie sich mit dem Administrator aus den Ausgaben an. Tragen Sie Ihren Mailserver unter
Administration, Ausgehende E-Mails ein.

**Was erhalten bleibt.** Konfiguration, Uploads und Erweiterungen liegen in den Volumes `data`, `custom` und
`client_custom`, Datensätze in MariaDB. Hintergrundaufgaben laufen im Container `worker`. MariaDB ist enthalten oder
kommt aus einer installierten MariaDB-Anwendung dieses Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: AGPL-3.0-or-later (EspoCRM).
