# WordPress

WordPress 7.2 auf PHP 8.3 und Apache, das Content-Management-System für Websites und Blogs mit Themes, Plugins und dem
Block-Editor. TLS endet am gemeinsamen Ingress; die Adresse der Seite ist der Hostname aus dem Store.

Öffnen Sie nach der Installation die Webadresse und schließen Sie den Installationsassistenten sofort ab (Titel der
Seite, Administrator und Passwort): Der erste Besucher schließt ihn ab. Melden Sie sich danach am Dashboard an
(`ADMIN_URL`). Themes, Plugins und Uploads liegen im Volume der Installation; Beiträge und Einstellungen in MariaDB, das
enthalten ist oder aus einer installierten MariaDB-Anwendung dieses Dienstes kommt (nutzen Sie ein eigenes
Tabellenpräfix, wenn mehrere Seiten eine Datenbank teilen). Zum Versand von E-Mails (Passwort-Zurücksetzen,
Benachrichtigungen) braucht WordPress ein SMTP-Plugin.

Lizenz: GNU General Public License v2.0 oder später.
