# Eclipse Mosquitto

Eclipse Mosquitto 2.0, der MQTT-Broker für IoT-Geräte, Sensoren und Hausautomation. Anonyme Clients werden abgewiesen:
Geräte melden sich mit dem erzeugten Benutzer und Passwort an (Verbindungsdaten `URL`, `HOST`, `PORT`, `USER` und
`PASSWORD`). Gespeicherte Nachrichten (retained) und persistente Sitzungen bleiben im Volume der Installation. Neben
reinem MQTT (Port 1883) spricht der Broker MQTT über WebSockets (Port 9001) für Browser-Clients.

Beide Listener sind unverschlüsselt: Lassen Sie sie privat oder veröffentlichen Sie sie nur an eine Adresse (z. B. ein
privates oder Interconnect-Netzwerk), solange kein TLS-Proxy davorsteht.

Lizenz: Eclipse Public License 2.0 (oder, nach Ihrer Wahl, Eclipse Distribution License 1.0).
