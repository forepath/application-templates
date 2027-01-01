# Decabill application templates

Templates of the [Decabill](https://decabill.com) Application Store: each application is a Docker Compose file plus a
manifest that tells Decabill which settings to ask for, which secrets to generate, which ports and hostnames to
publish and which other applications it can use. Decabill fetches this repository, verifies the signed index and offers
the applications in its store.

## Layout

```
repository.yaml                 name and title of the repository
takedowns.yaml                  withdrawn versions (hidden, installations flagged)
keys/*.pub                      public signing keys (documentation; Decabill trusts the configured key only)
index.yaml + index.yaml.sig     built and signed by CI (sha256 of every file, Ed25519 signature)
apps/<app>/app.yaml             title, summary, categories, licence (SPDX), homepage, source, role
apps/<app>/icon.svg             optional icon (shown as an image)
apps/<app>/<version>/           manifest.yaml, compose.yaml, README.md, README.de.md, rarely compose.swarm.yaml
limits.yaml                     suggested resource limits (source for the compose files)
```

Every version has its own folder: the compose file and everything around it are versioned together. The template
version (semver, the folder name) is independent of the application's own version (`appVersion`).

## Manifest

```yaml
apiVersion: apps.decabill.io/v1
kind: ApplicationTemplate
name: valkey                  # = app folder
version: 1.0.0                # = version folder
appVersion: "9.2.2"
channel: stable               # or beta
targets: [server, swarm]      # where it can be installed; left out: single servers only
requires:
  modules: [dns-manager]      # add-ons the service needs (optional)
  host: [vm-max-map-count]    # host preparations of Decabill: vm-max-map-count, gvisor
env:                          # the .env of the installation
  - key: VALKEY_PASSWORD
    label: { en: Password, de: Passwort }
    secret: true
    generate: { length: 32, charset: alnum }   # alnum | hex | base64url | safe
  - key: APPEND_ONLY
    type: enum                # string, password, text, integer, boolean, enum, email, url, hostname
    default: "yes"
    editable: advanced        # always (store form) | advanced (folded away) | never
    options: [{ value: "yes" }, { value: "no" }]
  - key: PUBLIC_URL
    value: "${http.web.url}"  # computed: never asked for
ports:
  - { name: valkey, service: valkey, target: 6379, hostPort: 6379, default: private }
  # protocol: udp; count: 100 publishes target 10000 to 10099 as one entry (up to 200, always the same numbers)
  - { name: media, service: pbx, target: 10000, count: 100, protocol: udp, modes: [address, public], default: public }
http:
  - { name: web, service: app, port: 8080 }      # HTTPS through the shared ingress (Traefik)
dependencies:
  - name: postgres
    app: postgres
    version: ">=1.0.0 <2.0.0"
    bundled: { services: [db], volumes: [db_data] }   # removed when an installed app is used instead
    provides:
      HOST: { bundled: "db", app: "${app.outputs.HOST}" }
outputs:
  - { key: URL, value: "redis://:${env.VALKEY_PASSWORD}@${host.valkey}:6379/0", secret: true }
updates:
  from: ">=1.0.0"             # versions that may update to this one
  steps:
    - { name: migrate, phase: after, service: app, command: ["app", "migrate"] }
```

### Expressions

Values may use `${...}` references (no functions, no code):

| Reference | Value |
| --- | --- |
| `env.KEY` | another entry of the manifest |
| `install.id`, `install.name`, `install.project` | the installation (`project` = compose project `as-<name>`) |
| `service.fqdn`, `service.hostname`, `service.ipv4` | the Decabill service the application runs on |
| `http.<name>.fqdn`, `http.<name>.url` | hostname of an HTTP endpoint (`url` = `https://<fqdn>`) |
| `port.<name>.hostPort`, `port.<name>.address`, `port.<name>.mode` | how a port is published |
| `host.<service>` | DNS name of a compose service on the project network (`<project>-<service>`) |
| `dep.<name>.<KEY>` | a value a dependency provides (bundled or from the installed application) |
| `app.outputs.<KEY>` | output of the installed application (inside `provides.app` only) |
| `platform.acmeEmail` | the platform's Let's Encrypt contact |

`$${` writes a literal `${`.

### Compose rules

Decabill writes the values into `.env` (single-quoted: Docker Compose reads them literally) and the compose file
references them as `${KEY}`. It adds ports, Traefik labels, owner labels and networks itself. A version can only be
installed when its compose file passes the policy check:

- images with a version tag (digest pinning recommended), no `build`
- no `ports` (declare them in the manifest), no `container_name`, `extends`, `profiles`, `links`, `volumes_from`, `cgroup_parent`
- no privileged containers, host network / PID / IPC namespaces, host devices or extra capabilities
- no host paths or the Docker socket; trusted (official) repositories may declare an exception with a reason
- no external or fixed-name networks and volumes, no `configs` / `secrets` from files (use `content`)
- no labels starting with `io.decabill.` or `traefik.`
- every `${VAR}` of the compose file is an env entry of the manifest; `$$` for a literal `$`
- variables only in `environment`, `command`, `entrypoint`, `healthcheck` and config `content` (all other keys are
  checked literally, so they must not use variables)
- the licence (`app.yaml`) is an OSI-approved SPDX id

## Docker Swarm

`targets` in the manifest says where a version can be installed: `server` (Docker Compose on one server), `swarm` or
both. Without it a version is for single servers only. Set `swarm` only after the version has really run in a swarm of
at least two nodes: start, sign-in, a write that is still there after `docker service update --force` and a second
deployment with a changed setting. Decabill versions that do not know `targets` skip these versions.

One `compose.yaml` usually serves both. Decabill translates it for a swarm: `restart` becomes a restart policy, a
service with `restart: "no"` a job, `tmpfs` and `shm_size` become mounts, ports are published on all nodes, and the
services of one volume stay on the node that has the volume. Only if the two really have to differ, add a
`compose.swarm.yaml` with the same service names; it is used in swarms instead.

Rules for templates that run in a swarm:

- **Any start order.** A swarm ignores `depends_on`: everything starts at once, also after an update. A service has to
  wait for what it needs or end, so that it is started again.
- **No setup that the health check waits for.** Other services only find a service once it is healthy. If the health
  check waits for a setup job, and the job for the service, neither ever finishes. Let the health check do the first
  setup itself (see `actual-budget` or `jellyfin`).
- **Nothing open before the setup is done.** As the web service no longer waits for a setup job, its health check must
  fail as long as a default password or an installer is reachable (see `zabbix` or `mautic`).
- **Shared folders need a sign.** A job that fills a volume for another service leaves a marker when it is done, and the
  other service waits for it (see `source` and `app` of the framework templates).
- **Jobs run at every deployment** and are repeated until they succeed.
- **Health checks must be right.** A swarm replaces a container that stays unhealthy; a server only marks it.
- **Configuration files are read-only** there. If an image wants to change their owner or mode, set `uid`, `gid` and
  `mode` (in decimal: `420` is `0644`).
- **No client addresses.** Published ports reach the container with an address of the swarm. Applications that need the
  real one (DNS resolvers, telephony, BGP with a password, STUN) stay with single servers. Web applications get it from
  the ingress in `X-Forwarded-For`.
- **No senders by name.** Inside an installation too, a service sees the address of a load balancer, not the one behind
  the name of the caller. Allow private ranges instead of names (see `agent` of `zabbix`).
- **Setup jobs wait for the finished application**, not for the tables they need: an early attempt can leave half an
  account behind (see `passbolt`).
- **Ports** are `private` or `public` there: `localhost` and `address` do not exist and become `private`.
- Not possible: host preparations, `network_mode`, the Docker socket, host devices.

## Resource limits

Suggested limits are standard Compose: `deploy.resources.limits` with `memory`, `pids` and, rarely, `cpus` per service.
Decabill fills them into the form of new installations, where they can be changed or removed. Installations without
limits keep running without them after an update. Decabill versions that do not know the suggestions apply them as fixed
limits.

The values come from `limits.yaml`:

```sh
npm run measure -- <compose project> 300   # highest use of a running application, with suggestions
npm run limits                             # writes limits.yaml into the compose files
npm run limits -- --check                  # only lists what differs
```

`npm run limits` never changes a published version: it creates the next patch version, and updates that one until it is
published. Set `measured: true` once an app's values are based on real use. Runtimes that size themselves by the memory
they see (Java with `MaxRAMPercentage`) go by the limit, so measure again after changing it.

## Publishing

1. Add or change `apps/<app>/<version>/` (a new version gets a new folder; never change a published version).
2. Open a pull request: CI builds the index and validates the compose files.
3. After the merge, CI builds `index.yaml`, signs it with the repository secret `APP_TEMPLATES_SIGNING_KEY` and
   commits `index.yaml` and `index.yaml.sig`.

Locally:

```sh
npm install
npm run keygen official          # once: official.key (secret) + keys/official.pub
npm run build-index
npm run sign official.key
npm run verify
```

Decabill trusts the public key configured in its settings (`BILLING_APP_STORE_PUBLIC_KEYS`, Administration →
Settings → Add-ons → Application Store) or on the repository entry (Administration → Template repositories).

## Persistence and first start

- Everything an application or its administrator may change lives in a named volume: data, uploads, plugins, themes and
  configuration. Declare every `VOLUME` of the image as well (or a `tmpfs`), otherwise Docker creates anonymous volumes.
- A template starts ready to use: it creates the administrator with a generated password and closes default accounts and
  setup pages before anyone else can reach them. Applications without a sign-in of their own get a proxy with one.
- One-time work (setup, migrations) is a service with `restart: "no"` that can run again at any time: it must recognise
  that it is done and end with exit code 0. Decabill counts it as done.
- Networks of other installations cannot be joined; use a dependency for a database of the same server.
- Templates for languages and frameworks take a Git repository or create a starter project, and keep changed files.

Categories (`app.yaml`): `ai`, `analytics`, `automation`, `billing`, `business`, `cache`, `cms`, `crm`, `database`,
`developer-tools`, `e-commerce`, `education`, `framework`, `identity`, `iot`, `it-management`, `knowledge`, `marketing`,
`media`, `messaging`, `monitoring`, `networking`, `productivity`, `project-management`, `runtime`, `search`, `security`,
`storage`, `telephony`, `website`. The console and the public list translate these; use a new one only together with its translation.

## Licences

The templates are MIT licensed (see `LICENSE`). Each application keeps its own licence (`app.yaml`). Only applications
under OSI-approved licences that allow hosting them for others are accepted; source-available licences (SSPL, BUSL,
Elastic License, Sustainable Use License and similar) are not. Icons are generic artwork of this repository; product
names are used to describe the software only.
