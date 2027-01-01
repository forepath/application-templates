# Grafana

Grafana 13.4 (Open-Source-Edition) für Dashboards und Alarme auf Metriken, Logs und Traces. Sie startet mit einem
erzeugten Administrator (`ADMIN_USER`, `ADMIN_PASSWORD`): Melden Sie sich unter der Webadresse an und ändern Sie das
Passwort in Ihrem Profil. Das Passwort im Store wird nur beim allerersten Start verwendet. Dashboards, Benutzer und
Datenquellen liegen in der eingebauten Datenbank von Grafana im Volume der Installation; Zugangsdaten von Datenquellen
werden mit einem erzeugten Schlüssel verschlüsselt.

Die Selbstregistrierung ist standardmäßig aus: Laden Sie Benutzer über die Verwaltung ein oder schalten Sie sie im
Store ein. Um Daten aus einer anderen Anwendung dieses Dienstes zu lesen (z. B. PostgreSQL, InfluxDB oder ClickHouse),
nutzen Sie deren Ausgabe `HOST` als Adresse.

Lizenz: GNU Affero General Public License v3.0.
