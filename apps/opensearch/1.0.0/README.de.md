# OpenSearch

OpenSearch 3 als einzelner Knoten mit Security-Plugin: Jede Anfrage braucht den Benutzer `admin` und das erzeugte
Passwort (Verbindungsdaten `URL`, `USER`, `PASSWORD`). Die REST-API antwortet auf Port 9200 per HTTPS mit dem
Demo-Zertifikat, das das Image erzeugt; Clients müssen dieses Zertifikat akzeptieren (z. B. `curl -k` oder
`ssl.verify: false`). Ersetzen Sie es durch eigene Zertifikate, bevor Sie sich netzwerkübergreifend auf TLS verlassen.

OpenSearch braucht einen erhöhten Wert für `vm.max_map_count` auf dem Server; Decabill bereitet den Host vor der
Installation vor. Wählen Sie einen Java-Heap von höchstens der Hälfte des Arbeitsspeichers (erweiterte Einstellungen).
Lassen Sie den Port privat, solange nichts außerhalb des Servers den Cluster braucht; "Nur dieser Server" oder eine
Adresse (z. B. ein privates oder Interconnect-Netzwerk) halten ihn aus dem öffentlichen Internet heraus.

Lizenz: Apache License 2.0.
