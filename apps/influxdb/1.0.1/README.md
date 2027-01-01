# InfluxDB

InfluxDB 3 Core, the time series database, with data on a local volume and a generated admin token (connection details
`URL` and `TOKEN`). Write line protocol and query with SQL or InfluxQL through the HTTP API on port 8181, for example
with the `influxdb3` CLI, Telegraf or a client library; send the token as `Authorization: Bearer <TOKEN>`. Databases
are created on the first write. Create tokens with fewer permissions for your applications with the admin token.

Keep the port private unless something outside the server writes or reads data; "This server only" or one address
(e.g. a private or Interconnect network) keep it off the public internet.

**Continue with kept data.** The database keeps its admin token. When you install InfluxDB again on existing data, enter
the old value under the advanced settings (the token without `apiv3_` at the beginning); with a new one the
installation does not become healthy.

Licence: InfluxDB 3 Core is dual-licensed under the MIT and Apache 2.0 licences.
