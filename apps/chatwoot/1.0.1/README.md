# Chatwoot

Chatwoot collects the messages of your customers from live chat, e-mail and social networks in one shared inbox.

**First steps.** Sign in with the e-mail address and password from the outputs. Create an inbox under Settings,
Inboxes; for a live chat, Chatwoot shows the code for your website. Nobody can register: invite your team under
Settings, Agents.

**E-mail.** Invitations, password resets and replies need your SMTP server in the settings.

**Administration.** The area for the whole installation is under `/super_admin`, with the same sign-in.

**What is kept.** Conversations and contacts are in the included PostgreSQL, uploaded files in the `storage` volume.
Back up both together.

This is the Community Edition without the paid functions of the Enterprise Edition. The database needs an extension
for the search, so an installed PostgreSQL cannot be used.

TLS ends at the shared ingress.

Licence: MIT (Chatwoot).
