# Matrix

Matrix is an open network for encrypted chat, groups and calls. This template runs your own server (Synapse) and the
web application Element.

**First steps.** Open Element and sign in with the administrator from the outputs. Keep the recovery key that Element
shows: without it, encrypted messages are lost on a new device. Create further users in the terminal of the `synapse`
container with `register_new_matrix_user -c /decabill/homeserver.yaml http://localhost:8008`; nobody can register
alone.

**The server name is permanent.** User names end with the address of the server from the settings (`@name:address`).
It cannot be changed later, so choose your own domain before the installation.

**Other servers.** Users can write to people on other Matrix servers, unless you turn that off in the settings.

**What is kept.** Uploaded files and the key of the server are in the `data` volume, messages in the included
PostgreSQL. Back up both together. PostgreSQL needs a special sort order for Synapse, so an installed PostgreSQL
cannot be used.

Calls between two people work directly; behind strict networks they need a TURN server, which is not included.

TLS ends at the shared ingress.

Licence: AGPL-3.0 (Synapse and Element).
