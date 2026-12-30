# LibreNMS

LibreNMS finds routers, switches, firewalls and servers in your network, records their ports, traffic and state and
sends alerts.

**First steps.** Sign in with the administrator from the outputs and add the first device under Devices. The device
has to answer SNMP queries of this server; use SNMP version 3 wherever the device supports it, because versions 1 and
2c are not encrypted.

**Reach your devices.** Devices behind a router are reached through an Interconnect or the Network add-on. Do not open
SNMP to the internet.

**What is kept.** Graphs, plugins and your own configuration are in the `data` volume, devices, events and alerts in
MariaDB. MariaDB is included or taken from an installed MariaDB application of this service.

TLS ends at the shared ingress.

Licence: GPL-3.0-or-later (LibreNMS).
