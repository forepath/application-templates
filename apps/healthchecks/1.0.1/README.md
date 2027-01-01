# Healthchecks

Healthchecks watches regular tasks: each task calls its own address when it is done, and you are notified when the
call does not come.

**First steps.** Sign in with the e-mail address and password from the outputs, create a check and add its address to
your cron job, for example `curl -fsS https://your-address/ping/UUID`. Notifications by e-mail need the SMTP server in
the advanced settings; webhooks, ntfy, Matrix and others work without it.

**What is kept.** Everything is in PostgreSQL. PostgreSQL is included or taken from an installed PostgreSQL
application of this service.

TLS ends at the shared ingress.

Licence: BSD-3-Clause (Healthchecks).
