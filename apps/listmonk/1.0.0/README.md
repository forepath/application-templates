# listmonk

listmonk manages subscribers, lists and campaigns and sends newsletters through your mail server.

**First steps.** Sign in with the administrator from the outputs and enter your mail server under Settings, SMTP.
listmonk sends nothing before that.

**What is kept.** Subscribers, campaigns and settings are in PostgreSQL, uploaded files in the `uploads` volume.
PostgreSQL is included or taken from an installed PostgreSQL application of this service.

TLS ends at the shared ingress.

Licence: AGPL-3.0 (listmonk).
