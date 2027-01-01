# Headscale

Headscale verbindet Ihre Geräte und Server mit den Apps von Tailscale direkt und verschlüsselt, ohne Konto bei
Tailscale. Es ist ein unabhängiges Projekt.

**Erste Schritte.** Das Log des Containers `setup` (Add-on Container) zeigt beim ersten Start einmalig den Schlüssel
für die Administration. Öffnen Sie die Adresse der Administration, gefolgt von `/admin`, und melden Sie sich damit an.
Einen neuen Schlüssel erstellen Sie im Terminal des Containers `headscale` mit `headscale apikeys create`.

**Geräte verbinden.** `tailscale up --login-server <Adresse des Steuerungsservers>` zeigt einen Link; bestätigen Sie
das Gerät in der Administration. In den Apps für Handys wählen Sie in den Kontoeinstellungen einen alternativen
Server.

**Vermittlung.** Geräte, die sich nicht direkt erreichen, nutzen die Vermittlung dieses Servers; sie sieht nur
verschlüsselte Daten. Sie braucht den öffentlichen UDP-Port 3478. Kein Server von Tailscale ist beteiligt.

**Was erhalten bleibt.** Benutzer, Geräte und Schlüssel liegen im Volume `data`, Einstellungen der Administration in
`headplane`.

TLS endet am gemeinsamen Ingress.

Lizenz: BSD-3-Clause (Headscale; Headplane: MIT).
