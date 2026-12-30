# Static website

nginx liefert die Dateien Ihrer Website aus, zum Beispiel einen fertigen Build oder selbst geschriebene Seiten.

**Ihre Dateien.** Geben Sie die HTTPS-Adresse eines Git-Repositorys an (bei einem privaten mit Zugriffstoken); jede
erneute Bereitstellung holt den neuesten Stand des Branches. Ohne Repository entsteht eine Startseite: Ersetzen Sie
die Dateien im Volume `app` (`/srv/app`). Liegen die Dateien in einem Ordner des Repositorys, nennen Sie ihn in den
erweiterten Einstellungen.

**Was erhalten bleibt.** Die Dateien liegen im Volume `app`, die Git-Daten in `repository`. Dateien, die Sie dort
ändern, bleiben: Stehen sie im Konflikt mit einem neuen Stand des Repositorys, bleibt der lokale Stand und das Log des
Containers `source` weist darauf hin. Versteckte Dateien (etwa `.env`) werden nie ausgeliefert.

TLS endet am gemeinsamen Ingress.

Lizenz: BSD-2-Clause (nginx). Ihre Dateien behalten ihre eigene Lizenz.
