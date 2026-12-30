# Matrix

Matrix ist ein offenes Netzwerk für verschlüsselte Chats, Gruppen und Anrufe. Diese Vorlage betreibt einen eigenen
Server (Synapse) und die Webanwendung Element.

**Erste Schritte.** Öffnen Sie Element und melden Sie sich mit dem Administrator aus den Ausgaben an. Bewahren Sie den
Wiederherstellungsschlüssel auf, den Element zeigt: Ohne ihn sind verschlüsselte Nachrichten auf einem neuen Gerät
verloren. Weitere Benutzer legen Sie im Terminal des Containers `synapse` mit `register_new_matrix_user -c
/decabill/homeserver.yaml http://localhost:8008` an; niemand kann sich selbst registrieren.

**Der Servername ist endgültig.** Benutzernamen enden mit der Adresse des Servers aus den Einstellungen
(`@name:adresse`). Sie lässt sich später nicht ändern, wählen Sie Ihre eigene Domain also vor der Installation.

**Andere Server.** Benutzer können Menschen auf anderen Matrix-Servern schreiben, sofern Sie das nicht in den
Einstellungen ausschalten.

**Was erhalten bleibt.** Hochgeladene Dateien und der Schlüssel des Servers liegen im Volume `data`, Nachrichten in
der enthaltenen PostgreSQL. Sichern Sie beide zusammen. PostgreSQL braucht für Synapse eine besondere Sortierung,
deshalb kann keine installierte PostgreSQL verwendet werden.

Anrufe zwischen zwei Personen funktionieren direkt; hinter strengen Netzwerken brauchen sie einen TURN-Server, der
nicht enthalten ist.

TLS endet am gemeinsamen Ingress.

Lizenz: AGPL-3.0 (Synapse and Element).
