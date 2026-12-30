# GLPI

GLPI manages tickets, devices, software, contracts and users of an IT department.

**First steps.** The first start sets up the database, which takes a few minutes. Sign in with the administrator from
the outputs. The default accounts of GLPI (`glpi`, `tech`, `normal`, `post-only`) are disabled.

**What is kept.** Documents, configuration and marketplace plugins are in the `data` volume, manually installed
plugins in `plugins`, everything else is in MariaDB. The key for stored passwords is in `data`: back up both together.
MariaDB is included or taken from an installed MariaDB application of this service.

TLS ends at the shared ingress.

Licence: GPL-3.0-or-later (GLPI).
