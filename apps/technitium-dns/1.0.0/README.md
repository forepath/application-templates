# Technitium DNS Server

Technitium DNS Server answers queries for your own zones and can resolve other names for private networks. Zones,
records, DNSSEC, block lists and further users are managed in the browser.

**First steps.** Sign in as `admin` with the password from the outputs and add a zone.

**Public zones.** Publish both DNS ports on the public address of the server (one address; publishing on every address
fails while the server's own resolver uses port 53) and let UDP and TCP port 53 through a firewall in front of the
server. Then enter the server as name server at your registrar.

**Resolving other names.** Off by default. Allow it for private networks only when the DNS ports are not public:
Docker can hide the address of the asking computer, and an open resolver is abused for attacks within hours.

**What is kept.** Everything is in the `config` volume.

TLS ends at the shared ingress.

Licence: GPL-3.0-only (Technitium).
