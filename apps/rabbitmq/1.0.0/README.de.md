# RabbitMQ

RabbitMQ 4.4, der Message-Broker für AMQP-Warteschlangen und Streams, mit erzeugtem Benutzer und Passwort
(Verbindungsdaten `URL`, `HOST`, `PORT`, `USER` und `PASSWORD`). Der Benutzer ist Administrator: Er darf weitere
Benutzer, virtuelle Hosts und Berechtigungen anlegen.

Die Verwaltungskonsole ist optional: Geben Sie ihr einen Hostnamen, um sie im Browser zu öffnen (Anmeldung mit demselben
Benutzer), oder schalten Sie sie ab, wenn Sie den Broker nur aus Ihren Anwendungen verwalten.

Lassen Sie den AMQP-Port privat, solange nichts außerhalb des Servers den Broker braucht; "Nur dieser Server" oder eine
Adresse (z. B. ein privates oder Interconnect-Netzwerk) halten ihn aus dem öffentlichen Internet heraus.

Lizenz: Mozilla Public License 2.0.
