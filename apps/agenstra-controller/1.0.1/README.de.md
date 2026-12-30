# Agenstra Controller

Die Steuerung und Konsole von Agenstra: API mit Worker und Scheduler, PostgreSQL mit pgvector
(Wissens-Embeddings), Valkey und OpenSearch, über HTTPS veröffentlicht durch den gemeinsamen Ingress.

Verbinden Sie Worker (die Anwendung "Agenstra Worker" auf diesem oder anderen Diensten) in der Konsole. Beschränken
Sie "Erlaubte Worker-Hosts" auf deren Hostnamen, sobald sie existieren.

Provider-Plugins liegen im Volume `provider_plugins` (`/var/lib/forepath/provider-plugins`); nennen Sie ihre Pakete in
den erweiterten Einstellungen.

Lizenz: MIT (forepath).
