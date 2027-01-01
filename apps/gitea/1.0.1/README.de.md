# Gitea

Gitea 28.5, ein selbst gehosteter Git-Dienst mit Pull-Requests, Code-Review, Issues, Wikis, einer Paket-Registry und
Gitea Actions (CI, mit eigenen Runnern). Die Installation ist sofort einsatzbereit: Der Einrichtungsassistent entfällt,
und der Administrator (`ADMIN_USER`, `ADMIN_PASSWORD`) wird beim ersten Start angelegt. Melden Sie sich unter der
Webadresse an und ändern Sie das Passwort; das Passwort im Store gilt nur für den ersten Start.

Git funktioniert über HTTPS (die Webadresse) und SSH (`SSH`, standardmäßig Port 2222; der veröffentlichte Port erscheint
in den Klon-URLs). Die Selbstregistrierung ist aus: Legen Sie Benutzer in der Verwaltung an oder schalten Sie sie im
Store ein. Die Daten von Gitea liegen in PostgreSQL, das enthalten ist oder aus einer installierten
PostgreSQL-Anwendung dieses Dienstes kommt, und in den Volumes der Installation (Repositories, LFS-Objekte, Pakete).

Lizenz: MIT.
