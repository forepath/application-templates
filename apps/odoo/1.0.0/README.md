# Odoo Community

Odoo is business software made of modules: CRM, sales, purchasing, stock, projects, website, shop and more. This is
the free Community edition; some modules exist only in the paid Enterprise edition.

**First steps.** The first start sets up the database, which takes a few minutes. Sign in with the administrator from
the outputs and turn on modules under Apps.

**What is kept.** Attachments are in the `data` volume, further modules in `addons` (`/mnt/extra-addons`), records are
in PostgreSQL. Back up all of them together. PostgreSQL is included or taken from an installed PostgreSQL application
of this service.

A new major version of Odoo needs a migration of the database, so this template stays with version 20.

TLS ends at the shared ingress.

Licence: LGPL-3.0 (Odoo Community).
