# Moodle

Moodle is a learning platform for schools, universities and companies: courses, assignments, tests, forums and
certificates.

**First steps.** The first start sets up the platform, which takes a few minutes. Sign in with the administrator from
the outputs. E-mails need the SMTP server in the advanced settings.

**What is kept.** Moodle with its plugins is in the `html` volume, uploads and course files are in `moodledata`,
everything else is in PostgreSQL. Scheduled tasks run in the container. PostgreSQL is included or taken from an
installed PostgreSQL application of this service.

Moodle publishes no ready image for production. This template uses the community image `erseco/alpine-moodle` (MIT),
pinned to a fixed version.

TLS ends at the shared ingress.

Licence: GPL-3.0-or-later (Moodle).
