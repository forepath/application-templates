# InfluxDB

InfluxDB 3 Core, die Zeitreihendatenbank, mit Daten auf einem lokalen Volume und erzeugtem Admin-Token
(Verbindungsdaten `URL` und `TOKEN`). Schreiben Sie Line Protocol und fragen Sie per SQL oder InfluxQL über die
HTTP-API auf Port 8181 ab, z. B. mit der `influxdb3`-CLI, Telegraf oder einer Client-Bibliothek; senden Sie das Token als
`Authorization: Bearer <TOKEN>`. Datenbanken entstehen beim ersten Schreiben. Erstellen Sie mit dem Admin-Token Tokens
mit weniger Rechten für Ihre Anwendungen.

Lassen Sie den Port privat, solange nichts außerhalb des Servers Daten schreibt oder liest; "Nur dieser Server" oder
eine Adresse (z. B. ein privates oder Interconnect-Netzwerk) halten ihn aus dem öffentlichen Internet heraus.

**Mit vorhandenen Daten weiterarbeiten.** Die Datenbank behält ihr Admin-Token. Wenn Sie InfluxDB auf vorhandenen Daten
neu installieren, tragen Sie in den erweiterten Einstellungen den alten Wert ein (das Token ohne `apiv3_` am Anfang);
mit einem neuen wird die Installation nicht betriebsbereit.

Lizenz: InfluxDB 3 Core steht unter der MIT- und der Apache-2.0-Lizenz (Dual-Lizenz).
