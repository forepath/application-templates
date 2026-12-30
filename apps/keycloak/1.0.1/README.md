# Keycloak

Keycloak 26.8, the identity and access management server: single sign-on for your applications over OpenID Connect and
SAML, user federation (LDAP, Active Directory), social and enterprise identity providers, two-factor authentication
and passkeys. TLS ends at the shared ingress; Keycloak builds its URLs from the hostname.

Keycloak starts with a temporary administrator (`ADMIN_USER`, `ADMIN_PASSWORD`). Sign in to the admin console
(`ADMIN_CONSOLE_URL`), create a permanent administrator in the master realm, then delete the temporary one. The store's
password is used for the very first start only. Create a realm of its own for your applications; its issuer is
`<URL>/realms/<realm>`.

All data lives in PostgreSQL, which is included or taken from an installed PostgreSQL application of this service.
Keycloak needs about 1 GB of memory.

Own themes and providers (extensions) belong in the `themes` and `providers` volumes; redeploy the application after
adding a provider.

Licence: Apache License 2.0.
