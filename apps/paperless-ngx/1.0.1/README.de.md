# Paperless-ngx

Paperless-ngx liest gescannte Dokumente und PDF-Dateien ein, erkennt ihren Text, ordnet sie nach Absender, Art und
Schlagwort und macht sie durchsuchbar.

**Erste Schritte.** Melden Sie sich mit dem Administrator aus den Ausgaben an und laden Sie Dokumente im Browser, per
E-Mail (Einstellungen, E-Mail) oder mit einer App hoch. Dateien, die in das Volume `consume` kopiert werden, werden
übernommen und dort entfernt.

**Was erhalten bleibt.** Dokumente liegen im Volume `media`, der Suchindex in `data`, Angaben in PostgreSQL. Sichern
Sie alle zusammen, oder führen Sie im Terminal `document_exporter ../export` aus und sichern Sie das Volume `export`.
PostgreSQL ist enthalten oder kommt aus einer installierten PostgreSQL-Anwendung dieses Dienstes.

Klären Sie für gesetzliche Aufbewahrungspflichten mit Ihrer Steuerberatung, ob dieses Archiv genügt. Word- und
Excel-Dateien brauchen weitere Programme, die nicht enthalten sind.

TLS endet am gemeinsamen Ingress.

Lizenz: GPL-3.0 (Paperless-ngx).
