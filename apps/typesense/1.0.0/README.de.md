# Typesense

Typesense ist eine Suchmaschine für Websites, Shops und Anwendungen: Ergebnisse schon beim Tippen, mit Toleranz für
Tippfehler.

**Erste Schritte.** Die Ausgaben enthalten Adresse und Administratorschlüssel. Beispiel: `curl -H
"X-TYPESENSE-API-KEY: SCHLUESSEL" https://ihre-adresse/collections`. Legen Sie für Websites einen Schlüssel an, der
nur suchen darf; den Administratorschlüssel nie in eine Webseite einbauen.

**Was erhalten bleibt.** Der Index liegt im Volume `data` und wird im Betrieb im Arbeitsspeicher gehalten: Planen Sie
etwa das Zwei- bis Dreifache der Größe des durchsuchbaren Texts als Speicher.

TLS endet am gemeinsamen Ingress.

Lizenz: GPL-3.0 (Typesense).
