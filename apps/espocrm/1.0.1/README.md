# EspoCRM

EspoCRM manages companies, contacts, sales opportunities, activities, e-mails and support cases. Fields and layouts
can be adapted in the administration.

**First steps.** Sign in with the administrator from the outputs. Enter your mail server under Administration,
Outbound Emails.

**What is kept.** Configuration, uploads and extensions are in the volumes `data`, `custom` and `client_custom`,
records are in MariaDB. Background jobs run in the `worker` container. MariaDB is included or taken from an installed
MariaDB application of this service.

TLS ends at the shared ingress.

Licence: AGPL-3.0-or-later (EspoCRM).
