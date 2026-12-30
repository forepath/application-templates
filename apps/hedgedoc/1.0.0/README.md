# HedgeDoc

HedgeDoc is an editor for Markdown notes, diagrams and presentations that several people write at the same time.

**First steps.** Sign in with the e-mail address and password from the outputs. Further accounts: allow registration
in the settings, or run `bin/manage_users --add name@example.com` in the terminal of the container.

**What is kept.** Notes are in PostgreSQL, uploaded images in the `uploads` volume. PostgreSQL is included or taken
from an installed PostgreSQL application of this service.

TLS ends at the shared ingress.

Licence: AGPL-3.0 (HedgeDoc).
