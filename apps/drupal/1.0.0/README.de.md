# Drupal

Drupal ist ein Content-Management-System für strukturierte, mehrsprachige und größere Websites.

**Erste Schritte.** Die Website wird beim ersten Start installiert. Melden Sie sich unter `/user/login` mit dem
Administrator aus den Ausgaben an. Drupal startet leer: Bis Sie eine Startseite wählen (Konfiguration,
Grundeinstellungen der Website), sehen Besucher nur das Anmeldeformular.

**Inhaltstypen.** Legen Sie sie unter Struktur an, oder fügen Sie die fertigen im Terminal des Containers hinzu
(Verzeichnis `/opt/drupal/web`): `runuser -u www-data -- php core/scripts/drupal recipe
core/recipes/page_content_type`; `article_content_type` ergänzt Artikel.

**Module und Themes.** Installieren Sie sie mit Composer im Terminal des Containers (Verzeichnis `/opt/drupal`), zum
Beispiel `composer require drupal/pathauto`, und schalten Sie sie unter Erweitern ein.

**Was erhalten bleibt.** Das ganze Projekt (Kern, Module, Themes, Uploads, Einstellungen) liegt im Volume `project`,
die Inhalte in MariaDB. Drupal selbst aktualisieren Sie mit `composer update "drupal/core-*" --with-all-dependencies`
und öffnen Sie danach `/update.php`; eine neue Version der Vorlage aktualisiert PHP und den Webserver. MariaDB ist
enthalten oder kommt aus einer installierten MariaDB-Anwendung dieses Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: GPL-2.0-or-later (Drupal).
