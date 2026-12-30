# Jellyfin

Jellyfin streamt Ihre eigenen Filme, Serien, Musik und Fotos auf Browser, Handys und Fernseher.

**Erste Schritte.** Melden Sie sich mit dem Administrator aus den Ausgaben an. Kopieren Sie Ihre Dateien in das Volume
`media` (`/media` im Container) und fügen Sie sie im Dashboard als Bibliotheken hinzu.

**Geschwindigkeit.** Das Umwandeln von Videos braucht viel Rechenleistung. Dateien, die Ihre Geräte direkt abspielen,
brauchen fast keine.

**Was erhalten bleibt.** Benutzer, Einstellungen und Metadaten liegen im Volume `config`, Ihre Dateien in `media`. Das
Volume `cache` kann neu entstehen.

Bieten Sie nur Inhalte an, für die Sie die Rechte haben.

TLS endet am gemeinsamen Ingress.

Lizenz: GPL-2.0 (Jellyfin).
