# Gitea

Gitea 28.5, a self-hosted Git service with pull requests, code review, issues, wikis, a package registry and Gitea
Actions (CI, with your own runners). The installation is ready to use: the setup wizard is skipped and the
administrator (`ADMIN_USER`, `ADMIN_PASSWORD`) is created on the first start. Sign in at the web address and change
the password; the store's password is used for the first start only.

Git works over HTTPS (the web address) and SSH (`SSH`, port 2222 by default; the published port appears in the clone
URLs). Self sign-up is off: create users in the administration, or switch it on in the store. Gitea's data lives in
PostgreSQL, which is included or taken from an installed PostgreSQL application of this service, and in the
installation's volumes (repositories, LFS objects, packages).

Licence: MIT.
