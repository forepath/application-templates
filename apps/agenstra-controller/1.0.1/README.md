# Agenstra Controller

The Agenstra control plane and console: API with worker and scheduler, PostgreSQL with pgvector (knowledge
embeddings), Valkey and OpenSearch, published over HTTPS through the shared ingress.

Connect workers (the "Agenstra Worker" application on this or other services) in the console. Restrict "Allowed
worker hosts" to their hostnames once they exist.

Provider plugins are kept in the `provider_plugins` volume (`/var/lib/forepath/provider-plugins`); name their packages in
the advanced settings.

Licence: MIT (forepath).
