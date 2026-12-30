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
apps/<app>/<version>/           manifest.yaml, compose.yaml, README.md, README.de.md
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
