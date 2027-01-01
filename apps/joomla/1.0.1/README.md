# Joomla

Joomla is a content management system for websites, portals and communities with many extensions and templates.

**First steps.** The website is installed on the first start. Sign in under `/administrator` with the administrator
from the outputs. Enter your mail server under System, Global Configuration, Server.

**What is kept.** All files (extensions, templates, media, configuration) are in the `data` volume, the content is in
MariaDB. Update Joomla itself in its administration under System, Update; a new template version updates PHP and the
web server. MariaDB is included or taken from an installed MariaDB application of this service.

TLS ends at the shared ingress.

Licence: GPL-2.0-or-later (Joomla).
