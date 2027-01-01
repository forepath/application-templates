# ClickHouse

ClickHouse 26.8 LTS, die spaltenorientierte Analysedatenbank, als einzelner Server mit erzeugtem Benutzer und Passwort
(Verbindungsdaten `URL` für das native Protokoll auf Port 9000, `HTTP_URL` für die HTTP-Schnittstelle auf Port 8123).
Der Benutzer darf weitere Benutzer und Rechte verwalten (`CREATE USER`, `GRANT`), sodass Ihre Anwendungen eigene Konten
erhalten können. Ohne Passwort lehnt ClickHouse jede Abfrage ab.

Lassen Sie beide Ports privat, solange nichts außerhalb des Servers die Datenbank braucht; "Nur dieser Server" oder eine
Adresse (z. B. ein privates oder Interconnect-Netzwerk) halten sie aus dem öffentlichen Internet heraus.

Lizenz: Apache License 2.0.
