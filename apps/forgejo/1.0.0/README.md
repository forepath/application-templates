# Forgejo

Forgejo is a platform for Git repositories with issues, pull requests, releases, packages and a wiki. It is the
community fork of Gitea.

**First steps.** Sign in with the administrator from the outputs. Git works over HTTPS and over SSH; the SSH port is
shown in the clone addresses. Automation (Actions) needs a runner that you set up on another server.

**What is kept.** Repositories, uploads, packages and the configuration are in the `data` volume, everything else is
in PostgreSQL. PostgreSQL is included or taken from an installed PostgreSQL application of this service.

TLS ends at the shared ingress.

Licence: GPL-3.0-or-later (Forgejo).
