# Agenstra Worker

The Agenstra manager API: it runs agents in sandboxed containers (gVisor, prepared on the server by the store) and is
connected from an Agenstra Controller with its endpoint and API key (see "Connection details").

The worker controls Docker on the server (Docker socket): install it on a service dedicated to agents.

Licence: MIT (forepath).
