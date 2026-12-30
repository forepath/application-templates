# Chatwoot

Chatwoot sammelt die Nachrichten Ihrer Kunden aus Live-Chat, E-Mail und sozialen Netzwerken in einem gemeinsamen
Posteingang.

**Erste Schritte.** Melden Sie sich mit E-Mail-Adresse und Passwort aus den Ausgaben an. Legen Sie unter
Einstellungen, Posteingänge einen Posteingang an; für einen Live-Chat zeigt Chatwoot den Code für Ihre Website.
Niemand kann sich registrieren: Laden Sie Ihr Team unter Einstellungen, Agenten ein.

**E-Mail.** Einladungen, das Zurücksetzen von Passwörtern und Antworten brauchen Ihren SMTP-Server in den
Einstellungen.

**Administration.** Der Bereich für die ganze Installation liegt unter `/super_admin`, mit derselben Anmeldung.

**Was erhalten bleibt.** Unterhaltungen und Kontakte liegen in der enthaltenen PostgreSQL, hochgeladene Dateien im
Volume `storage`. Sichern Sie beide zusammen.

Dies ist die Community Edition ohne die kostenpflichtigen Funktionen der Enterprise Edition. Die Datenbank braucht
eine Erweiterung für die Suche, deshalb kann keine installierte PostgreSQL verwendet werden.

TLS endet am gemeinsamen Ingress.

Lizenz: MIT (Chatwoot).
