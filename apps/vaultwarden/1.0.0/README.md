# Vaultwarden

Vaultwarden 1.38, a lightweight server for the Bitwarden password manager apps, browser extensions and CLI (set the
web address as the self-hosted server URL in the apps). Vaults are end-to-end encrypted on the clients; the server keeps
them in its built-in database in the installation's volume. Live sync (WebSockets) works through the hostname.

Sign-ups are allowed after the installation: create your accounts right away, then switch sign-ups off in the store.
The admin page (`ADMIN_URL`, sign in with `ADMIN_TOKEN`) lets you invite users, set up SMTP for invitations and
two-factor e-mails, and manage organisations. Settings saved on the admin page take precedence over the store's values.
Vaultwarden logs a hint that the admin token is not hashed: it is a long random value only the store shows you.

Vaultwarden is an independent project and not affiliated with Bitwarden, Inc.

Licence: GNU Affero General Public License v3.0.
