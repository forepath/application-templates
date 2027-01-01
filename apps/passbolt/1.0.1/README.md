# Passbolt

Passbolt is a password manager for teams. Passwords are encrypted in the browser and shared with single people or
groups.

**First steps.** The log of the `setup` container (add-on Containers) contains the personal link for the first
administrator. Open it in a browser with the Passbolt extension and choose your passphrase. Until then, every
deployment shows the link again. Keep the recovery kit: nobody can restore a lost key.

**E-mail.** Passbolt invites people and recovers accounts by e-mail. Enter your SMTP server in the settings.

**What is kept.** The server key is in the `gpg` volume, the keys of the interface in `jwt`, everything else is in
MariaDB. All three belong together in a backup. MariaDB is included or taken from an installed MariaDB application of
this service.

TLS ends at the shared ingress.

Licence: AGPL-3.0 (Passbolt).
