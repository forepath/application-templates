# Drupal

Drupal is a content management system for structured, multilingual and larger websites.

**First steps.** The website is installed on the first start. Sign in under `/user/login` with the administrator from
the outputs. Drupal starts empty: until you choose a front page (Configuration, Basic site settings), visitors only
see the sign-in form.

**Content types.** Create them under Structure, or add the ready-made ones in the terminal of the container (directory
`/opt/drupal/web`): `runuser -u www-data -- php core/scripts/drupal recipe core/recipes/page_content_type`;
`article_content_type` adds articles.

**Modules and themes.** Install them with Composer in the terminal of the container (directory `/opt/drupal`), for
example `composer require drupal/pathauto`, and turn them on under Extend.

**What is kept.** The whole project (core, modules, themes, uploads, settings) is in the `project` volume, the content
is in MariaDB. Update Drupal itself with `composer update "drupal/core-*" --with-all-dependencies` and open
`/update.php` afterwards; a new template version updates PHP and the web server. MariaDB is included or taken from an
installed MariaDB application of this service.

TLS ends at the shared ingress.

Licence: GPL-2.0-or-later (Drupal).
