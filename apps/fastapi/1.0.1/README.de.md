# FastAPI

FastAPI auf Python 3.15 mit dem Server Uvicorn. Die interaktive Dokumentation liegt unter `/docs`.

**Ihr Code.** Geben Sie die HTTPS-Adresse eines Git-Repositorys an (bei einem privaten mit Zugriffstoken). Jede
erneute Bereitstellung holt den neuesten Stand des Branches, installiert die Abhängigkeiten, baut und startet das
Projekt. Ohne Repository legt der erste Start ein lauffähiges Startprojekt an.

**Was erhalten bleibt.** Der Code mit Abhängigkeiten, Builds und Uploads liegt im Volume `app` (`/srv/app` im
Container), die Git-Daten in `repository`. Dateien, die Sie dort ändern, bleiben: Stehen sie im Konflikt mit einem
neuen Stand des Repositorys, bleibt der lokale Stand und das Log des Containers `source` weist darauf hin. Geben Sie
später ein Repository an, wandern die bisherigen Dateien in einen Ordner `previous-<Datum>` im Volume.

**Ihre Anwendung muss** auf Port 8000 auf allen Adressen lauschen (die Variable `PORT` enthält ihn). Befehle und
weitere Umgebungsvariablen sind erweiterte Einstellungen. Der erste Start lädt und baut, das kann einige Minuten
dauern.

TLS endet am gemeinsamen Ingress.

Lizenz: MIT (FastAPI). Ihr Code behält seine eigene Lizenz.
