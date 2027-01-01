# Apache Kafka

Apache Kafka speichert Ströme von Ereignissen und gibt sie an beliebig viele Anwendungen weiter.

**Anwendungen verbinden.** Veröffentlichen Sie den Port in den Einstellungen nur für diesen Server oder auf einer
Adresse, zum Beispiel eines privaten Netzwerks oder von Interconnect. Clients verwenden diese Adresse und diesen Port
mit Benutzer und Passwort aus den Ausgaben, `SASL_PLAINTEXT` und `SCRAM-SHA-512`. Kafka teilt jedem Client diese
Adresse mit, sie muss für ihn also genau so erreichbar sein. Die Verbindung ist nicht verschlüsselt und kann deshalb
nicht ins Internet veröffentlicht werden.

**Im Swarm.** Der Port bleibt privat: Kafka kann nur die Adresse eines Servers bekannt geben. Anwendungen im selben
Docker-Netzwerk verwenden die Adresse im Docker-Netzwerk aus den Ausgaben, mit demselben Benutzer und Passwort.

**Topics.** Legen Sie sie im Terminal des Containers an, zum Beispiel `/opt/kafka/bin/kafka-topics.sh
--bootstrap-server localhost:9094 --create --topic orders`.

**Was erhalten bleibt.** Ereignisse liegen für die gewählte Zeit im Volume `data`. Es ist ein einzelner Knoten ohne
Kopien auf anderen Servern.

Lizenz: Apache-2.0 (Apache Kafka).
