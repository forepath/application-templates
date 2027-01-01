# Node-RED

Node-RED verbindet Geräte, Onlinedienste und Schnittstellen: Sie zeichnen Abläufe im Browser, statt Programme zu
schreiben.

**Erste Schritte.** Melden Sie sich im Editor mit dem Benutzer aus den Ausgaben an. Weitere Knoten installieren Sie
über „Palette verwalten“.

**Sicherheit.** Nur der Editor verlangt ein Passwort. Adressen, die Sie mit einem Knoten „http in“ anlegen, sind
öffentlich; schützen Sie sie im Ablauf. Abläufe können beliebigen Code im Container ausführen, geben Sie das Passwort
also nur an Personen Ihres Vertrauens.

**Was erhalten bleibt.** Abläufe, Zugangsdaten, Knoten und Projekte liegen im Volume `data`. Zugangsdaten sind mit
einem Schlüssel dieser Installation verschlüsselt.

TLS endet am gemeinsamen Ingress.

Lizenz: Apache-2.0 (Node-RED).
