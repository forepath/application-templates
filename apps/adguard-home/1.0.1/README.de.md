# AdGuard Home

AdGuard Home beantwortet die DNS-Anfragen Ihrer Geräte und blockiert dabei Werbung und Tracker auf allen.

**Erste Schritte.** Melden Sie sich mit dem Administrator aus den Ausgaben an. Sperrlisten und Regeln finden Sie unter
Filter.

**Netzwerk.** Zunächst kann nur dieser Server Anfragen stellen. Veröffentlichen Sie in den Einstellungen beide
DNS-Ports auf einer privaten Adresse des Servers, zum Beispiel der Adresse in einem Interconnect-Netz, und tragen Sie
diese Adresse auf Ihren Geräten als DNS-Server ein. Eine öffentliche Adresse wird bewusst nicht angeboten: Offene
Resolver werden innerhalb von Stunden für Angriffe missbraucht. Andere als private Netze werden zusätzlich abgelehnt;
die Liste finden Sie in den DNS-Einstellungen unter Zugriffseinstellungen.

**Was erhalten bleibt.** Einstellungen, Statistiken und das Anfrageprotokoll liegen in den Volumes `conf` und `work`.

TLS endet am gemeinsamen Ingress.

Lizenz: GPL-3.0-only (AdGuard).
