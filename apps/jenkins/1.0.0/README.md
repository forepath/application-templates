# Jenkins

Jenkins runs pipelines that build, test and deliver software.

**First steps.** The first start downloads the plugins from the settings (pipelines and Git by default), which takes a
few minutes. Sign in with the administrator from the outputs. Further plugins are under Manage Jenkins.

**Agents.** Pipelines should run on separate servers or containers: add agents under Manage Jenkins, Nodes. Agents
connect over HTTPS (WebSocket), so no further port is needed. The server itself runs no builds until you give the
built-in node executors.

**What is kept.** Jobs, plugins, credentials and results are in the `home` volume.

TLS ends at the shared ingress.

Licence: MIT (Jenkins).
