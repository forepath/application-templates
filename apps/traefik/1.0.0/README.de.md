# Traefik (gemeinsamer Ingress)

Der Application Store installiert Traefik einmal pro Dienst, vor der ersten Anwendung, die über HTTPS veröffentlicht
wird. Traefik lauscht auf den Ports 80 und 443, leitet HTTP auf HTTPS um und holt Let's-Encrypt-Zertifikate für jeden
Hostnamen der Anwendungen des Stores (HTTP-01: der Hostname muss auf den Server zeigen).

Geroutet werden nur Container des Stores (`io.decabill.owner=application-store`). Der Docker-Socket ist nur lesend
eingebunden, damit Traefik ihre Labels lesen kann.

Lizenz: MIT (Traefik Labs).
