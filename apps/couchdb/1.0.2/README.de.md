# Apache CouchDB

Apache CouchDB 3.5 als einzelner Knoten: eine Dokumentendatenbank mit HTTP/JSON-API, Map/Reduce-Views, Mango-Abfragen
und Replikation (auch mit Offline-Clients wie PouchDB). Sie startet mit einem erzeugten Administrator
(Verbindungsdaten `URL`, `HOST`, `PORT`, `USER` und `PASSWORD`) und legt ihre Systemdatenbanken beim ersten Start an.

Der Hostname ist optional: Geben Sie ihr einen, um die API und die Weboberfläche Fauxton (`/_utils`) über HTTPS zu
erreichen, z. B. für Replikation von anderen Standorten. Lassen Sie den Port privat, solange nichts außerhalb des
Servers ihn unverschlüsselt braucht.

Lizenz: Apache License 2.0.
