# Garage

Garage ist ein Objektspeicher mit S3-Schnittstelle: Anwendungen, Backup-Programme und Skripte legen Dateien in Buckets
ab.

**Erste Schritte.** Die Ausgaben zeigen Adresse, Region, einen ersten Bucket und dessen Zugriffsschlüssel. Beispiel:
`aws --endpoint-url https://ihre-adresse --region garage s3 ls s3://data`. Verwenden Sie die Adressierung über den
Pfad (path-style).

**Weitere Buckets und Schlüssel.** Führen Sie Befehle im Container mit dem Add-on Container aus, zum Beispiel `/garage
bucket create photos`, `/garage key create photos-app` und `/garage bucket allow --read --write photos --key
photos-app`.

**Was erhalten bleibt.** Objekte liegen im Volume `data`, ihr Verzeichnis in `meta`. Sichern Sie beide zusammen. Es
ist ein einzelner Knoten ohne Kopien auf anderen Servern.

TLS endet am gemeinsamen Ingress.

Lizenz: AGPL-3.0 (Garage).
