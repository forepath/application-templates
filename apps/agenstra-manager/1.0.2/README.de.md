# Agenstra Worker

Die Manager-API von Agenstra: Sie führt Agenten in abgeschotteten Containern aus (gVisor, vom Store auf dem Server
vorbereitet) und wird von einem Agenstra Controller mit Endpunkt und API-Schlüssel verbunden (siehe
"Verbindungsdaten").

Der Worker steuert Docker auf dem Server (Docker-Socket): Installieren Sie ihn auf einem Dienst nur für Agenten.

Provider-Plugins liegen im Volume `provider_plugins` (`/var/lib/forepath/provider-plugins`); nennen Sie ihre Pakete in
den erweiterten Einstellungen.

Lizenz: MIT (forepath).
