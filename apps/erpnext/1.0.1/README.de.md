# ERPNext

ERPNext umfasst Buchhaltung, Einkauf, Verkauf, Lager, Produktion, Projekte und Kunden in einer Anwendung.

**Erste Schritte.** Der erste Start richtet die Datenbank ein, das dauert bis zu zehn Minuten. Melden Sie sich als
`Administrator` mit dem Passwort aus den Ausgaben an; ein Assistent fragt dann nach Unternehmen, Land und Kontenplan.

**Was erhalten bleibt.** Dateien, Sicherungen und der Schlüssel liegen im Volume `sites`, Datensätze in der
enthaltenen MariaDB. Sichern Sie beide zusammen. `bench --site site backup` im Terminal des Containers `erpnext`
schreibt eine Sicherung in das Volume `sites`.

MariaDB braucht für ERPNext besondere Einstellungen, deshalb kann keine installierte MariaDB verwendet werden. Klären
Sie mit Ihrer Steuerberatung, ob die Buchhaltung den Anforderungen Ihres Landes genügt.

TLS endet am gemeinsamen Ingress.

Lizenz: GPL-3.0 (ERPNext).
