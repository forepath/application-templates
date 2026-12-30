# MikoPBX

MikoPBX ist eine vollständige Telefonanlage: Nebenstellen, Leitungen zu Ihrem Telefonanbieter, Rufgruppen,
Warteschlangen, Sprachmenüs, Konferenzen und Aufzeichnungen.

**Erste Schritte.** Melden Sie sich mit dem Administrator aus den Ausgaben an. Legen Sie unter Telefonie Nebenstellen
an und unter Routing, Telefonieanbieter Ihren Telefonanbieter. Richten Sie die Nebenstellen in Tischtelefonen oder
Softphones ein: Server ist die Adresse dieser Installation, das Passwort steht bei der Nebenstelle.

**Ports.** Telefone melden sich an Port 5060 an (oder verschlüsselt an 5061), Gespräche nutzen die UDP-Ports 10000 bis
10099, genug für etwa 50 gleichzeitige Gespräche. Sie sind zunächst privat: Veröffentlichen Sie sie in den
Einstellungen, auf einer privaten Adresse für Telefone im eigenen Netzwerk oder öffentlich für Telefone an anderen
Orten. Die Nummern bleiben gleich, deshalb passt nur eine Telefonanlage auf einen Server.

**Sicherheit.** Telefonanlagen im Internet werden ständig angegriffen, und gestohlene Passwörter kosten echtes Geld.
Behalten Sie die erzeugten Passwörter, lassen Sie den Schutz vor dem Erraten von Passwörtern eingeschaltet, und
vereinbaren Sie mit Ihrem Anbieter eine Grenze für Gesprächskosten und Auslandsnummern.

**Notrufe.** Stellen Sie sicher, dass Ihr Anbieter Notrufe mit dem richtigen Standort weitergibt, und behalten Sie
einen anderen Weg, Hilfe zu rufen: Ohne Strom, Internet oder diesen Server funktioniert die Telefonanlage nicht.

**Aufzeichnungen.** Gespräche aufzuzeichnen erfordert in vielen Ländern, auch in Deutschland, die Einwilligung aller
Beteiligten.

**Was erhalten bleibt.** Einstellungen liegen im Volume `config`, Aufzeichnungen, Sprachnachrichten und Anruflisten in
`storage`.

Der Container darf seine eigenen Netzwerkeinstellungen ändern (NET_ADMIN), um Angreifer zu sperren, nicht die des
Servers. MikoPBX bietet kostenpflichtige Module auf einem eigenen Marktplatz an; die Telefonanlage funktioniert ohne
sie.

TLS endet am gemeinsamen Ingress.

Lizenz: GPL-3.0-or-later (MikoPBX).
