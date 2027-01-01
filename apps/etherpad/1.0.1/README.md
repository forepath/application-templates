# Etherpad

Etherpad is a text editor for groups: everybody opens the same address and writes at the same time, each in their own
colour.

**First steps.** Enter a name for a new pad on the start page and share the address. The administration under `/admin`
needs the user `admin` and the password from the outputs.

**Access.** Pads are open to everyone who knows their name. With "Sign-in required" the users `admin` and `user` from
the outputs are needed for every pad.

**What is kept.** Pads are in PostgreSQL, plugins in the `plugins` volume. PostgreSQL is included or taken from an
installed PostgreSQL application of this service.

TLS ends at the shared ingress.

Licence: Apache-2.0 (Etherpad).
