# WireGuard Easy

WireGuard Easy lets phones, laptops and other servers join a private network through this server. New devices are
created in the browser and connect with a QR code or a file.

**First steps.** Sign in with the administrator from the outputs, create a client and scan its QR code with the
WireGuard app.

**Port.** Devices connect to UDP port 51820, which is public. A firewall in front of the server has to let it through.
Change the port in the settings of this application, not in WireGuard Easy; devices then need a new QR code or file.

**Access to your applications.** Connected devices use this server as their way to the internet and reach the
containers of this application only. To reach other applications, join their Docker network in the settings.

**What is kept.** Devices and keys are in the `config` volume. Whoever has a copy of it can use the VPN: protect
backups.

The container may change its own network settings (NET_ADMIN), not those of the server. The kernel of the server needs
WireGuard, which every current Linux has.

TLS ends at the shared ingress.

Licence: AGPL-3.0 (WireGuard Easy).
