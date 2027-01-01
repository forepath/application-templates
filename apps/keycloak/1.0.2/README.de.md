# Keycloak

Keycloak 26.8, der Server für Identitäts- und Zugriffsverwaltung: Single Sign-on für Ihre Anwendungen über OpenID
Connect und SAML, Benutzerföderation (LDAP, Active Directory), soziale und Unternehmens-Identitätsanbieter,
Zwei-Faktor-Authentifizierung und Passkeys. TLS endet am gemeinsamen Ingress; Keycloak bildet seine URLs aus dem
Hostnamen.

Keycloak startet mit einem temporären Administrator (`ADMIN_USER`, `ADMIN_PASSWORD`). Melden Sie sich an der
Admin-Konsole an (`ADMIN_CONSOLE_URL`), legen Sie im Master-Realm einen dauerhaften Administrator an und löschen Sie
danach den temporären. Das Passwort im Store gilt nur für den allerersten Start. Legen Sie für Ihre Anwendungen einen
eigenen Realm an; dessen Issuer ist `<URL>/realms/<realm>`.

Alle Daten liegen in PostgreSQL, das enthalten ist oder aus einer installierten PostgreSQL-Anwendung dieses Dienstes
kommt. Keycloak braucht etwa 1 GB Arbeitsspeicher.

Eigene Themes und Provider (Erweiterungen) gehören in die Volumes `themes` und `providers`; stellen Sie die Anwendung
nach dem Hinzufügen eines Providers neu bereit.

Lizenz: Apache License 2.0.
