# Laravel

Laravel 13 auf PHP 8.5 (nginx, PHP-FPM) mit Queue-Worker, Zeitplaner und PostgreSQL. Migrationen laufen bei jeder
Bereitstellung. Die Einstellungen kommen aus Umgebungsvariablen; legen Sie keine `.env`-Datei im Repository ab.

**Ihr Code.** Geben Sie die HTTPS-Adresse eines Git-Repositorys an (bei einem privaten mit Zugriffstoken). Jede
erneute Bereitstellung holt den neuesten Stand des Branches, installiert die Abhängigkeiten, baut und startet das
Projekt. Ohne Repository legt der erste Start ein lauffähiges Startprojekt an.

**Was erhalten bleibt.** Der Code mit Abhängigkeiten, Builds und Uploads liegt im Volume `app` (`/srv/app` im
Container), die Git-Daten in `repository`. Dateien, die Sie dort ändern, bleiben: Stehen sie im Konflikt mit einem
neuen Stand des Repositorys, bleibt der lokale Stand und das Log des Containers `source` weist darauf hin. Geben Sie
später ein Repository an, wandern die bisherigen Dateien in einen Ordner `previous-<Datum>` im Volume.

**Ihre Anwendung muss** auf Port 8080 auf allen Adressen lauschen (die Variable `PORT` enthält ihn). Befehle und
weitere Umgebungsvariablen sind erweiterte Einstellungen. Der erste Start lädt und baut, das kann einige Minuten
dauern.

PostgreSQL ist enthalten oder kommt aus einer installierten PostgreSQL-Anwendung dieses Dienstes. TLS endet am
gemeinsamen Ingress.

Lizenz: MIT (Laravel). Ihr Code behält seine eigene Lizenz.
