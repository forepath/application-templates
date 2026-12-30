# Jenkins

Jenkins führt Pipelines aus, die Software bauen, testen und ausliefern.

**Erste Schritte.** Der erste Start lädt die Plugins aus den Einstellungen (standardmäßig Pipelines und Git), das
dauert einige Minuten. Melden Sie sich mit dem Administrator aus den Ausgaben an. Weitere Plugins finden Sie unter
„Jenkins verwalten“.

**Agenten.** Pipelines sollten auf eigenen Servern oder Containern laufen: Fügen Sie Agenten unter „Jenkins
verwalten“, Knoten hinzu. Agenten verbinden sich über HTTPS (WebSocket), ein weiterer Port ist nicht nötig. Der Server
selbst führt keine Builds aus, bis Sie dem eingebauten Knoten Build-Prozessoren geben.

**Was erhalten bleibt.** Jobs, Plugins, Zugangsdaten und Ergebnisse liegen im Volume `home`.

TLS endet am gemeinsamen Ingress.

Lizenz: MIT (Jenkins).
