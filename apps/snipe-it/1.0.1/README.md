# Snipe-IT

Snipe-IT manages devices, licences, accessories and consumables: who has what, since when, and when does the warranty
end.

**First steps.** Sign in with the administrator from the outputs and set name, currency and language under Settings.
Notifications by e-mail need the SMTP server in the advanced settings.

**What is kept.** Uploads, signatures and keys are in the `data` volume, everything else is in MariaDB. Encrypted
fields need the key of this installation, which stays the same through updates. MariaDB is included or taken from an
installed MariaDB application of this service.

TLS ends at the shared ingress.

Licence: AGPL-3.0-or-later (Snipe-IT).
