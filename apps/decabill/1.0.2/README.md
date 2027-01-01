# Decabill

Decabill (billing, invoicing, service provisioning) as a store application: the API with its worker and scheduler,
the console and an internal web server, published over HTTPS through the shared ingress of the service.

- **Databases:** PostgreSQL, Valkey and OpenSearch are included. PostgreSQL and Valkey can instead be taken from
  installed applications of the service ("Uses" in the access step).
- **Sign-in:** "Users" lets the first visitor create the administrator account; turn off self sign-up afterwards in
  the settings of the installation. "Static API key" generates a key you find under "Connection details".
- **Secrets:** the encryption key, JWT and file signing secrets and the database passwords are generated once and kept
  on updates (regenerating the encryption key makes stored data unreadable).
- **Host:** OpenSearch needs `vm.max_map_count=262144`, which the store sets on the server.

Provider plugins are kept in the `provider_plugins` volume (`/var/lib/forepath/provider-plugins`); name their packages in
the advanced settings.

Licence: MIT (forepath).
