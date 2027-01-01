# Prometheus

Prometheus fragt in festen Abständen Messwerte von Anwendungen ab, speichert sie und wertet Alarmregeln aus. Grafana
zeigt sie in Dashboards.

**Quellen.** Tragen Sie Adressen von Messwerten (`host:port`, Pfad `/metrics`) in den Einstellungen ein, getrennt
durch Kommas. Anwendungen mit Webadresse werden über diese abgefragt. Um Container eigener Projekte des Add-ons
Container zu erreichen, wählen Sie deren Netzwerke unter „Netzwerke“ aus. Für mehr legen Sie Dateien im Volume `rules`
ab: `targets/*.yml` für weitere Quellen und `rules/*.yml` für Alarmregeln (`/etc/prometheus` im Container).

**Grafana.** Tragen Sie die Webadresse von Prometheus als Datenquelle ein, mit Basic-Authentifizierung und Benutzer
und Passwort aus den Ausgaben.

**Was erhalten bleibt.** Messwerte liegen für die gewählte Zeit im Volume `data`.

TLS endet am gemeinsamen Ingress.

Lizenz: Apache-2.0 (Prometheus).
