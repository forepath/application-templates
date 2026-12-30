# FreshRSS

FreshRSS collects news feeds, blogs and podcasts in one place, for one or more users.

**First steps.** Sign in with the administrator from the outputs and add your feeds. Feeds are refreshed every 20
minutes.

**Mobile apps.** Apps with the Google Reader or Fever interface connect to `/api/greader.php`; set an API password in
your profile first.

**What is kept.** Feeds, articles, users and settings are in the `data` volume, extensions in `extensions`.

TLS ends at the shared ingress.

Licence: AGPL-3.0 (FreshRSS).
