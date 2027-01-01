# FRRouting (BGP)

FRRouting exchanges routes between your routers, firewalls and servers with BGP. This application is the central point
the others connect to: as a route reflector in your own network or as a route server between several networks.

**First steps.** Enter your AS number, the network of the routers that may connect and the password. Set up this
server as BGP neighbour on the routers, with the same password. The role is chosen on the first start.

**Change the configuration.** Open the terminal of the container, start `vtysh`, enter `configure terminal`, change
the settings and store them with `write memory`. `show bgp summary` lists the connected routers.

**What it does not do.** It does not forward traffic and does not change the routes of this server: it needs no
additional rights for that. Use the add-ons Network and Interconnect for the routes of your servers.

**Password and published port.** The two do not work together: BGP signs every packet including its addresses, and
Docker changes the addresses of a published port. The password works for routers in the same Docker network. For routers
that connect through the published port, remove it in `vtysh` with `configure terminal`, `router bgp` and your AS
number, `no neighbor PEERS password`, `end` and `write memory`. Then only the network of the routers and your firewall
protect the connection: admit your routers alone, for example over an Interconnect.

**Port.** Routers connect to TCP port 179. Publish it on a private address or through an Interconnect; on the internet
only with a firewall that admits your routers alone.

**What is kept.** The configuration is in the `config` volume.

TLS ends at the shared ingress.

Licence: GPL-2.0-or-later (FRRouting).
