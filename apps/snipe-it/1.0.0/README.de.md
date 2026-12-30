# Snipe-IT

Snipe-IT verwaltet Geräte, Lizenzen, Zubehör und Verbrauchsmaterial: wer was seit wann hat und wann die Garantie
endet.

**Erste Schritte.** Melden Sie sich mit dem Administrator aus den Ausgaben an und stellen Sie Name, Währung und
Sprache unter Einstellungen ein. Benachrichtigungen per E-Mail brauchen den SMTP-Server in den erweiterten
Einstellungen.

**Was erhalten bleibt.** Uploads, Unterschriften und Schlüssel liegen im Volume `data`, alles andere in MariaDB.
Verschlüsselte Felder brauchen den Schlüssel dieser Installation, der bei Updates gleich bleibt. MariaDB ist enthalten
oder kommt aus einer installierten MariaDB-Anwendung dieses Dienstes.

TLS endet am gemeinsamen Ingress.

Lizenz: AGPL-3.0-or-later (Snipe-IT).
