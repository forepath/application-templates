# Redmine

Redmine manages projects with tickets, roles, Gantt chart, calendar, wiki, forums and time tracking.

**First steps.** Sign in as `admin` with the password from the outputs. E-mails need the SMTP server in the advanced
settings.

**Plugins and themes.** Put them into the volumes `plugins` and `themes` and redeploy the installation; their database
changes are applied at every start.

**What is kept.** Files are in the `files` volume, everything else is in PostgreSQL. PostgreSQL is included or taken
from an installed PostgreSQL application of this service.

TLS ends at the shared ingress.

Licence: GPL-2.0-or-later (Redmine).
