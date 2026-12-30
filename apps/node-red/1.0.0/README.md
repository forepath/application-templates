# Node-RED

Node-RED connects devices, online services and interfaces: you draw flows in the browser instead of writing programs.

**First steps.** Sign in to the editor with the user from the outputs. Install further nodes with "Manage palette".

**Security.** Only the editor asks for a password. Addresses that you create with an "http in" node are public;
protect them inside the flow. Flows can run any code in the container, so give the password only to people you trust.

**What is kept.** Flows, credentials, nodes and projects are in the `data` volume. Credentials are encrypted with a
key of this installation.

TLS ends at the shared ingress.

Licence: Apache-2.0 (Node-RED).
