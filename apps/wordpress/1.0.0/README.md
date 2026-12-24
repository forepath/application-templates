# WordPress

WordPress 7.2 on PHP 8.3 and Apache, the content management system for websites and blogs with themes, plugins and
the block editor. TLS ends at the shared ingress; the site address is the store's hostname.

After the installation, open the web address and finish the installation wizard right away (site title, administrator
and password): the first visitor completes it. Then sign in at the dashboard (`ADMIN_URL`). Themes, plugins and
uploads are kept in the installation's volume; posts and settings in MariaDB, which is included or taken from an
installed MariaDB application of this service (use a table prefix of its own when several sites share a database).
WordPress needs an SMTP plugin to send e-mails (password resets, notifications).

Licence: GNU General Public License v2.0 or later.
