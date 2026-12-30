# Headscale

Headscale connects your devices and servers directly and encrypted with the apps of Tailscale, without an account at
Tailscale. It is an independent project.

**First steps.** The log of the `setup` container (add-on Containers) shows the key for the administration once, on
the first start. Open the address of the administration, followed by `/admin`, and sign in with it. A new key is
created in the terminal of the `headscale` container with `headscale apikeys create`.

**Connect devices.** `tailscale up --login-server <address of the control server>` shows a link; confirm the device in
the administration. In the apps for phones, choose an alternative server in the account settings.

**Relay.** Devices that cannot reach each other directly use the relay of this server; it only sees encrypted data. It
needs the public UDP port 3478. No server of Tailscale is involved.

**What is kept.** Users, devices and keys are in the `data` volume, settings of the administration in `headplane`.

TLS ends at the shared ingress.

Licence: BSD-3-Clause (Headscale; Headplane: MIT).
