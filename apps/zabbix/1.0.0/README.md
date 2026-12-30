# Zabbix

Zabbix monitors servers, network devices, applications and websites and reports problems.

**First steps.** The first start sets up the database, which takes a few minutes. Sign in with the administrator from
the outputs. The default password of Zabbix is replaced.

**Monitor servers.** Install the Zabbix agent there. Active agents and proxies connect to port 10051 of this server;
the port is private at first and is published in the settings. Use encryption with a shared key (PSK) for every agent
outside your own network.

**What is kept.** Hosts, measurements and settings are in PostgreSQL, your own alert and check scripts in
`alertscripts` and `externalscripts`. PostgreSQL is included or taken from an installed PostgreSQL application of this
service.

TLS ends at the shared ingress.

Licence: AGPL-3.0 (Zabbix).
