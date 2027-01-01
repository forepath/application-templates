# Pi-hole

Pi-hole beantwortet die DNS-Anfragen Ihrer Geräte und blockiert dabei Werbung und Tracker auf allen.

**Erste Schritte.** Öffnen Sie die Adresse, gefolgt von `/admin`, und melden Sie sich mit dem Passwort aus den
Ausgaben an. Passwort und vorgelagerte Server ändern Sie in den Einstellungen dieser Anwendung, nicht in Pi-hole.

**Netzwerk.** Zunächst kann nur dieser Server Anfragen stellen. Veröffentlichen Sie in den Einstellungen beide
DNS-Ports auf einer privaten Adresse des Servers, zum Beispiel der Adresse in einem Interconnect-Netz, und tragen Sie
diese Adresse auf Ihren Geräten als DNS-Server ein. Eine öffentliche Adresse wird bewusst nicht angeboten: Offene
Resolver werden innerhalb von Stunden für Angriffe missbraucht.

**Was erhalten bleibt.** Einstellungen, Listen und Statistiken liegen im Volume `config`.

TLS endet am gemeinsamen Ingress.

Lizenz: EUPL-1.2 (Pi-hole).
