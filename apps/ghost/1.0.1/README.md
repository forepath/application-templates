# Ghost

Ghost is a publishing platform for blogs, magazines and newsletters with memberships.

**First steps.** Sign in under `/ghost` with the e-mail address and password from the outputs.

**E-mail.** Sign-in links for members and invitations need the SMTP server in the advanced settings. Bulk newsletters
additionally need a Mailgun account, which you enter in Ghost.

**What is kept.** Images, themes and other files are in the `content` volume, posts and settings are in MySQL (Ghost
supports no other database). MySQL is included or taken from an installed MySQL application of this service.

TLS ends at the shared ingress.

Licence: MIT (Ghost).
