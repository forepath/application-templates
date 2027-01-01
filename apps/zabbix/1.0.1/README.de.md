# Zabbix

Zabbix überwacht Server, Netzwerkgeräte, Anwendungen und Websites und meldet Probleme.

**Erste Schritte.** Der erste Start richtet die Datenbank ein, das dauert einige Minuten. Melden Sie sich mit dem
Administrator aus den Ausgaben an. Das Standardpasswort von Zabbix ist ersetzt.

**Server überwachen.** Installieren Sie dort den Zabbix-Agenten. Aktive Agenten und Proxys verbinden sich mit Port
10051 dieses Servers; der Port ist zunächst privat und wird in den Einstellungen veröffentlicht. Verwenden Sie für
jeden Agenten außerhalb des eigenen Netzwerks die Verschlüsselung mit einem gemeinsamen Schlüssel (PSK).

**Was erhalten bleibt.** Hosts, Messwerte und Einstellungen liegen in PostgreSQL, eigene Skripte für Alarme und
Prüfungen in `alertscripts` und `externalscripts`. PostgreSQL ist enthalten oder kommt aus einer installierten
PostgreSQL-Anwendung dieses Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: AGPL-3.0 (Zabbix).
