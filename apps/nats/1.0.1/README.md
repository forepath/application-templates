# NATS

NATS server 2.15 for publish-subscribe, request-reply and JetStream (persistent streams, key-value and object stores).
Clients authenticate with a generated token (connection details `URL`, `HOST`, `PORT` and `TOKEN`); JetStream keeps
its data in the installation's volume, limited to the storage limit you choose.

Keep the client port private unless something outside the server needs NATS; "This server only" or one address (e.g.
a private or Interconnect network) keep it off the public internet. The monitoring endpoint is only reachable inside
the container.

Licence: Apache License 2.0.
