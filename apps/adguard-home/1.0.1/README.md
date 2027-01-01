# AdGuard Home

AdGuard Home answers the DNS queries of your devices and blocks ads and trackers on all of them.

**First steps.** Sign in with the administrator from the outputs. Block lists and rules are under Filters.

**Network.** At first only this server can ask it. In the settings, publish both DNS ports on a private address of the
server, for example the address in an Interconnect network, and enter that address as DNS server on your devices. A
public address is not offered on purpose: open resolvers are abused for attacks within hours. Other networks than
private ones are refused as well; the list is under Settings, DNS settings, Access settings.

**What is kept.** Settings, statistics and the query log are in the volumes `conf` and `work`.

TLS ends at the shared ingress.

Licence: GPL-3.0-only (AdGuard).
