# Matomo

Matomo analyses visits of your websites; the data stays on your server.

**First steps.** Open the address right after the installation and complete the setup: the database is filled in
already, you create the administrator and the first website. Until you have done that, anyone who knows the address
could do it.

**What is kept.** The application with its plugins and configuration is in the `data` volume, visits and reports are
in MariaDB. Reports are prepared every hour by the `archive` container. Update Matomo itself in its administration; a
new template version updates PHP and the web server. MariaDB is included or taken from an installed MariaDB
application of this service.

TLS ends at the shared ingress.

Licence: GPL-3.0-or-later (Matomo).
