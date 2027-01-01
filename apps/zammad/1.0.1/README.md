# Zammad

Zammad collects requests from e-mail, web form, chat and phone as tickets and distributes them in the team.

**First steps.** The first start sets up the database, which takes several minutes. Sign in with the e-mail address
and password from the outputs and connect your mailbox under Channels, Email.

**Search.** Tickets are searched in the database. The full text search of attachments needs Elasticsearch, which is
not included because of its licence.

**What is kept.** Tickets, attachments and settings are in PostgreSQL, files of a changed storage setting in the
`storage` volume. PostgreSQL is included or taken from an installed PostgreSQL application of this service.

TLS ends at the shared ingress.

Licence: AGPL-3.0 (Zammad).
