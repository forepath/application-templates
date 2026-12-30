# Paperless-ngx

Paperless-ngx reads scanned documents and PDF files, recognises their text, sorts them by sender, type and tag and
makes them searchable.

**First steps.** Sign in with the administrator from the outputs and upload documents in the browser, by e-mail
(Settings, Mail) or with an app. Files that are copied into the `consume` volume are taken over and removed there.

**What is kept.** Documents are in the `media` volume, the search index in `data`, details in PostgreSQL. Back up all
of them together, or run `document_exporter ../export` in the terminal and save the `export` volume. PostgreSQL is
included or taken from an installed PostgreSQL application of this service.

For legally required retention check with your tax adviser whether this archive is sufficient. Word and Excel files
need additional programs that are not included.

TLS ends at the shared ingress.

Licence: GPL-3.0 (Paperless-ngx).
