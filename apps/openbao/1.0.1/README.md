# OpenBao

OpenBao stores secrets such as passwords, API keys and certificates and gives them to applications in a controlled
way. It is the open fork of HashiCorp Vault and works with its clients.

**First steps.** Sign in with the method "Username" and the administrator from the outputs. A key-value store is ready
under `secret/`.

**Unsealing.** The safe opens by itself after a restart with the seal key of this installation (an output). Whoever
has the seal key and the data can read everything: keep it apart from your backups, but do not lose it, because the
data cannot be opened without it.

**What is kept.** All data is encrypted in the `data` volume.

TLS ends at the shared ingress.

Licence: MPL-2.0 (OpenBao).
