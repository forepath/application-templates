# WireGuard Easy

WireGuard Easy verbindet Handys, Laptops und andere Server über diesen Server zu einem privaten Netzwerk. Neue Geräte
legen Sie im Browser an; sie verbinden sich per QR-Code oder Datei.

**Erste Schritte.** Melden Sie sich mit dem Administrator aus den Ausgaben an, legen Sie einen Client an und scannen
Sie dessen QR-Code mit der WireGuard-App.

**Port.** Geräte verbinden sich mit dem UDP-Port 51820, der öffentlich ist. Eine Firewall vor dem Server muss ihn
durchlassen. Ändern Sie den Port in den Einstellungen dieser Anwendung, nicht in WireGuard Easy; Geräte brauchen
danach einen neuen QR-Code oder eine neue Datei.

**Zugriff auf Ihre Anwendungen.** Verbundene Geräte nutzen diesen Server als Weg ins Internet und erreichen nur die
Container dieser Anwendung. Um andere Anwendungen zu erreichen, verbinden Sie in den Einstellungen deren
Docker-Netzwerk.

**Was erhalten bleibt.** Geräte und Schlüssel liegen im Volume `config`. Wer eine Kopie davon hat, kann das VPN
nutzen: Schützen Sie Backups.

Der Container darf seine eigenen Netzwerkeinstellungen ändern (NET_ADMIN), nicht die des Servers. Der Kernel des
Servers braucht WireGuard, das jedes aktuelle Linux mitbringt.

TLS endet am gemeinsamen Ingress.

Lizenz: AGPL-3.0 (WireGuard Easy).
