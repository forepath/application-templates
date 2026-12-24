# MariaDB

MariaDB 12.3 LTS, die MySQL-kompatible relationale Datenbank, mit erzeugter Datenbank, Benutzer und Passwort
(Verbindungsdaten `URL`, `HOST`, `PORT`, `DATABASE`, `USER` und `PASSWORD`). Das Root-Konto hat ein eigenes erzeugtes
Passwort (`ROOT_PASSWORD`) für die Verwaltung, z. B. um weitere Datenbanken und Benutzer anzulegen. Bringt eine spätere
Vorlagenversion ein neueres MariaDB mit, wird das Datenverzeichnis beim ersten Start automatisch aktualisiert.

Lassen Sie den Port privat, solange nichts außerhalb des Servers die Datenbank braucht; "Nur dieser Server" oder eine
Adresse (z. B. ein privates oder Interconnect-Netzwerk) halten ihn aus dem öffentlichen Internet heraus.

Lizenz: GNU General Public License v2.0.
