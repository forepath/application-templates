# Traefik (shared ingress)

The Application Store installs Traefik once per service, before the first application that is published over HTTPS.
It listens on ports 80 and 443, redirects HTTP to HTTPS and obtains Let's Encrypt certificates for every hostname of
the store's applications (HTTP-01 challenge: the hostname must point to the server).

Only containers of the store are routed (`io.decabill.owner=application-store`). The Docker socket is mounted
read-only so Traefik can read their labels.

Licence: MIT (Traefik Labs).
