# Nextcloud

Nextcloud 35 (Apache), the platform for files, sharing, calendars and contacts, extensible with apps such as Talk,
Office and Deck. The installation runs on its own: the administrator (`ADMIN_USER`, `ADMIN_PASSWORD`) is created on the
first start, which takes a few minutes. Sign in at the web address and change the password; the store's password is
used for the installation only.

Background jobs run every five minutes in a second container (cron), maintenance jobs at night. Valkey caches and
locks files; PostgreSQL and Valkey are included or taken from installed applications of this service. Files are kept
in the installation's volume. The desktop and mobile apps connect to the web address (`WEBDAV_URL` for other WebDAV
clients).

Licence: GNU Affero General Public License v3.0 or later.
