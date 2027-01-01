# Kimai

Kimai records working times by customer, project and activity, evaluates them and creates invoices.

**First steps.** Sign in as `admin` with the password from the outputs. E-mails need the SMTP server in the advanced
settings.

**What is kept.** Plugins, invoice templates and uploads are in the `var` volume, records are in MariaDB. MariaDB is
included or taken from an installed MariaDB application of this service.

TLS ends at the shared ingress.

Licence: AGPL-3.0-or-later (Kimai).
