# Qdrant

Qdrant 1.21, the vector database for similarity search, recommendations and retrieval for AI applications. The REST API
(port 6333, `URL`) and gRPC (port 6334) need the generated API key (`api-key` header); a second, read-only key can be
handed to applications that only search. Telemetry to Qdrant is switched off.

The web dashboard is part of the REST API (`/dashboard`): when you publish the port, sign in there with the API key.
Keep both ports private unless something outside the server needs the database; "This server only" or one address
(e.g. a private or Interconnect network) keep them off the public internet.

Collections and snapshots are kept in volumes of the installation.

Licence: Apache License 2.0.
