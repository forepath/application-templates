# ntfy

ntfy sends push notifications to phones and browsers. Scripts and applications publish with a plain HTTP request.

**First steps.** Sign in with the administrator from the outputs, in the web interface and in the ntfy app (add your
server as default server). Example: `curl -u admin:PASSWORD -d "Backup done" https://your-address/backups`.

**Access.** Only signed-in users read and write topics unless you choose otherwise in the settings. The administrator
adds users in the terminal of the container with `ntfy user add NAME` and `ntfy access NAME TOPIC rw`.

**What is kept.** Users, access rules, cached messages and attachments are in the `data` volume.

TLS ends at the shared ingress.

Licence: Apache-2.0 (ntfy).
