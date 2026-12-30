# Immich

Immich sichert Fotos und Videos Ihrer Handys und zeigt sie nach Datum, Ort, Person und Inhalt.

**Erste Schritte.** Melden Sie sich mit E-Mail-Adresse und Passwort aus den Ausgaben an. Geben Sie in den Apps für
Android und iOS die Adresse dieser Installation ein.

**Was erhalten bleibt.** Fotos und Videos liegen im Volume `library`, Alben und Personen in der enthaltenen
PostgreSQL. Sichern Sie beide zusammen und bewahren Sie eine weitere Kopie Ihrer Fotos an einem anderen Ort auf.
Modelle für die Erkennung liegen in `models` und werden bei Bedarf neu geladen.

Die Datenbank braucht eine Erweiterung für die Suche nach Inhalten, deshalb kann keine installierte PostgreSQL
verwendet werden. Die Erkennung läuft vollständig auf diesem Server; Gesichter sind biometrische Daten, informieren
Sie also die abgebildeten Personen, wenn Sie sie über die Familie hinaus einsetzen.

TLS endet am gemeinsamen Ingress.

Lizenz: AGPL-3.0 (Immich).
