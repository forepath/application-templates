# Technitium DNS Server

Technitium DNS Server beantwortet Anfragen für Ihre eigenen Zonen und kann für private Netze weitere Namen auflösen.
Zonen, Einträge, DNSSEC, Sperrlisten und weitere Benutzer verwalten Sie im Browser.

**Erste Schritte.** Melden Sie sich als `admin` mit dem Passwort aus den Ausgaben an und legen Sie eine Zone an.

**Öffentliche Zonen.** Veröffentlichen Sie beide DNS-Ports auf der öffentlichen Adresse des Servers (eine Adresse; auf
allen Adressen schlägt es fehl, solange der eigene Resolver des Servers Port 53 nutzt) und lassen Sie UDP- und
TCP-Port 53 durch eine Firewall vor dem Server. Tragen Sie den Server danach bei Ihrem Registrar als Nameserver ein.

**Andere Namen auflösen.** Standardmäßig aus. Erlauben Sie es für private Netze nur, wenn die DNS-Ports nicht
öffentlich sind: Docker kann die Adresse des anfragenden Rechners verdecken, und ein offener Resolver wird innerhalb
von Stunden für Angriffe missbraucht.

**Was erhalten bleibt.** Alles liegt im Volume `config`.

TLS endet am gemeinsamen Ingress.

Lizenz: GPL-3.0-only (Technitium).
