# Signing keys

Public Ed25519 keys (`*.pub`, PEM/SPKI) of this repository. Decabill does **not** trust these files by themselves:
the operator configures the trusted key in Decabill (setting `BILLING_APP_STORE_PUBLIC_KEYS` or the repository entry
in Administration). The files here document which key signs the index.

Private keys never belong in this repository (`.gitignore` refuses `*.key` and `*.pem`).
