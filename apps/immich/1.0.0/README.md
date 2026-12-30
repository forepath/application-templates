# Immich

Immich backs up photos and videos of your phones and shows them by date, place, person and content.

**First steps.** Sign in with the e-mail address and password from the outputs. Enter the address of this installation
in the apps for Android and iOS.

**What is kept.** Photos and videos are in the `library` volume, albums and people in the included PostgreSQL. Back up
both together, and keep a further copy of your photos elsewhere. Models for the recognition are in `models` and are
downloaded again if needed.

The database needs an extension for the search by content, so an installed PostgreSQL cannot be used. Recognition runs
entirely on this server; faces are biometric data, so inform the people shown if you use it beyond your family.

TLS ends at the shared ingress.

Licence: AGPL-3.0 (Immich).
