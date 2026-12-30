# code-server

code-server ist Visual Studio Code im Browser: Ihre Entwicklungsumgebung auf einem Server, erreichbar von jedem Gerät.

**Erste Schritte.** Melden Sie sich mit dem Passwort aus den Ausgaben an. Erweiterungen kommen von Open VSX. Einen
Webserver, den Sie im Terminal starten, erreichen Sie nach der Anmeldung unter `/proxy/PORT/`.

**Sicherheit.** Wer das Passwort hat, kann beliebige Befehle im Container ausführen, auch als Administrator des
Containers. Auf den Server selbst hat der Container keinen Zugriff.

**Was erhalten bleibt.** Ihr Home-Verzeichnis mit Projekten, Einstellungen und Erweiterungen liegt im Volume `home`.
Programme, die Sie mit `apt` installieren, gehen verloren, wenn der Container neu erstellt wird; legen Sie solche
Befehle in ein ausführbares Skript in `~/entrypoint.d`, das bei jedem Start läuft.

TLS endet am gemeinsamen Ingress.

Lizenz: MIT (code-server).
