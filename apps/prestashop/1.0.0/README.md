# PrestaShop

PrestaShop is an online shop with catalogue, orders, customers and many modules for payment and shipping.

**First steps.** The first start installs the shop, which takes a few minutes. The back office has its own address,
shown in the outputs; sign in with the e-mail address and password from there. Enter your mail server under Advanced
Parameters, E-mail.

**What is kept.** All files (modules, themes, images, configuration) are in the `data` volume, the catalogue and
orders are in MariaDB. Update the shop itself with the Update Assistant module; a new template version updates PHP and
the web server. MariaDB is included or taken from an installed MariaDB application of this service.

The legal texts, prices and taxes of your shop are your responsibility.

TLS ends at the shared ingress.

Licence: OSL-3.0 (PrestaShop).
