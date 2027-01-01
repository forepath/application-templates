# Pi-hole

Pi-hole answers the DNS queries of your devices and blocks ads and trackers on all of them.

**First steps.** Open the address, followed by `/admin`, and sign in with the password from the outputs. The password
and the upstream servers are changed in the settings of this application, not in Pi-hole.

**Network.** At first only this server can ask it. In the settings, publish both DNS ports on a private address of the
server, for example the address in an Interconnect network, and enter that address as DNS server on your devices. A
public address is not offered on purpose: open resolvers are abused for attacks within hours.

**What is kept.** Settings, lists and statistics are in the `config` volume.

TLS ends at the shared ingress.

Licence: EUPL-1.2 (Pi-hole).
