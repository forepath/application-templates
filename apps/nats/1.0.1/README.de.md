# NATS

NATS-Server 2.15 für Publish-Subscribe, Request-Reply und JetStream (persistente Streams, Key-Value- und
Object-Stores). Clients melden sich mit einem erzeugten Token an (Verbindungsdaten `URL`, `HOST`, `PORT` und `TOKEN`);
JetStream speichert seine Daten im Volume der Installation, begrenzt auf die gewählte Speichergrenze.

Lassen Sie den Client-Port privat, solange nichts außerhalb des Servers NATS braucht; "Nur dieser Server" oder eine
Adresse (z. B. ein privates oder Interconnect-Netzwerk) halten ihn aus dem öffentlichen Internet heraus. Der
Monitoring-Endpunkt ist nur innerhalb des Containers erreichbar.

Lizenz: Apache License 2.0.
