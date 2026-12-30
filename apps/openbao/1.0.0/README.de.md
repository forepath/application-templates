# OpenBao

OpenBao speichert Geheimnisse wie Passwörter, API-Schlüssel und Zertifikate und gibt sie kontrolliert an Anwendungen
weiter. Es ist der offene Fork von HashiCorp Vault und funktioniert mit dessen Clients.

**Erste Schritte.** Melden Sie sich mit der Methode „Username“ und dem Administrator aus den Ausgaben an. Ein
Schlüssel-Wert-Speicher ist unter `secret/` bereit.

**Entsiegeln.** Der Tresor öffnet sich nach einem Neustart selbst mit dem Siegelschlüssel dieser Installation (eine
Ausgabe). Wer Siegelschlüssel und Daten hat, kann alles lesen: Bewahren Sie ihn getrennt von Ihren Backups auf, aber
verlieren Sie ihn nicht, denn ohne ihn lassen sich die Daten nicht öffnen.

**Was erhalten bleibt.** Alle Daten liegen verschlüsselt im Volume `data`.

TLS endet am gemeinsamen Ingress.

Lizenz: MPL-2.0 (OpenBao).
