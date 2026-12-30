# Jellyfin

Jellyfin streams your own films, series, music and photos to browsers, phones and televisions.

**First steps.** Sign in with the administrator from the outputs. Copy your files into the `media` volume (`/media` in
the container) and add them as libraries in the dashboard.

**Performance.** Converting video needs a lot of processor power. Files that your devices play directly need almost
none.

**What is kept.** Users, settings and metadata are in the `config` volume, your files in `media`. The `cache` volume
can be recreated.

Offer only content for which you have the rights.

TLS ends at the shared ingress.

Licence: GPL-2.0 (Jellyfin).
