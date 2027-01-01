# OpenSearch

OpenSearch 3 as a single node with the security plugin: every request needs the `admin` user and the generated
password (connection details `URL`, `USER`, `PASSWORD`). The REST API answers on port 9200 over HTTPS with the demo
certificate the image creates, so clients have to accept that certificate (for example `curl -k`, or
`ssl.verify: false`); replace it with your own certificates before you rely on TLS across networks.

OpenSearch needs a raised `vm.max_map_count` on the server; Decabill prepares the host before the installation. Choose
a Java heap of at most half of the server's memory (advanced settings). Keep the port private unless something outside
the server needs the cluster; "This server only" or one address (e.g. a private or Interconnect network) keep it off
the public internet.

Licence: Apache License 2.0.
