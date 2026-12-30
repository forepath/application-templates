# MediaWiki

MediaWiki is the software behind Wikipedia: linked pages with version history, discussions and rights.

**First steps.** Sign in with the administrator from the outputs. Under "Access" in the settings you choose who may
read and edit.

**Your own configuration.** Add settings to the file `custom.php` in the `config` volume (`/data/custom.php` in the
container). Put further extensions into `/data/extensions` and load them there, for example `wfLoadExtension( 'Name',
'/data/extensions/Name/extension.json' );`.

**What is kept.** Configuration and extensions are in the `config` volume, uploads in `images`, pages in MariaDB.
Every start brings the database to the version of the software. MariaDB is included or taken from an installed MariaDB
application of this service.

TLS ends at the shared ingress.

Licence: GPL-2.0-or-later (MediaWiki).
