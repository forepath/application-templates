# Decabill

Decabill (Abrechnung, Rechnungsstellung, Bereitstellung von Diensten) als Store-Anwendung: die API mit Worker und
Scheduler, die Konsole und ein interner Webserver, über HTTPS veröffentlicht durch den gemeinsamen Ingress des Dienstes.

- **Datenbanken:** PostgreSQL, Valkey und OpenSearch sind enthalten. PostgreSQL und Valkey können stattdessen aus
  installierten Anwendungen des Dienstes kommen ("Verwendet" im Schritt Zugriff).
- **Anmeldung:** Bei "Benutzer" legt der erste Besucher das Administratorkonto an; schalten Sie die
  Selbstregistrierung danach in den Einstellungen der Installation aus. "Statischer API-Schlüssel" erzeugt einen
  Schlüssel, den Sie unter "Verbindungsdaten" finden.
- **Geheimnisse:** Verschlüsselungsschlüssel, JWT- und Dateisignatur-Geheimnis sowie die Datenbankpasswörter werden
  einmal erzeugt und bei Updates behalten (ein neuer Verschlüsselungsschlüssel macht gespeicherte Daten unlesbar).
- **Host:** OpenSearch braucht `vm.max_map_count=262144`; der Store setzt den Wert auf dem Server.

Lizenz: MIT (forepath).
