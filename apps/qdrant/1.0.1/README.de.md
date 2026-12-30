# Qdrant

Qdrant 1.21, die Vektordatenbank für Ähnlichkeitssuche, Empfehlungen und Retrieval für KI-Anwendungen. Die REST-API
(Port 6333, `URL`) und gRPC (Port 6334) verlangen den erzeugten API-Schlüssel (Header `api-key`); ein zweiter,
schreibgeschützter Schlüssel kann an Anwendungen gehen, die nur suchen. Die Telemetrie an Qdrant ist abgeschaltet.

Das Web-Dashboard ist Teil der REST-API (`/dashboard`): Wenn Sie den Port veröffentlichen, melden Sie sich dort mit dem
API-Schlüssel an. Lassen Sie beide Ports privat, solange nichts außerhalb des Servers die Datenbank braucht; "Nur dieser
Server" oder eine Adresse (z. B. ein privates oder Interconnect-Netzwerk) halten sie aus dem öffentlichen Internet
heraus.

Collections und Snapshots liegen in Volumes der Installation.

Lizenz: Apache License 2.0.
