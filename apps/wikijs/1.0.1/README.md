# Wiki.js

Wiki.js is a wiki for teams and documentation with visual editor, Markdown, search and access rights.

**First steps.** Sign in with the e-mail address and password from the outputs. Title, languages, sign-in methods and
mail server are in the administration.

**What is kept.** Pages, uploads and settings are in PostgreSQL, working copies (for example of a connected Git
repository) in the `data` volume. PostgreSQL is included or taken from an installed PostgreSQL application of this
service.

TLS ends at the shared ingress.

Licence: AGPL-3.0 (Wiki.js).
