# ClickHouse

ClickHouse 26.8 LTS, the column-oriented analytics database, as a single server with a generated user and password
(connection details `URL` for the native protocol on port 9000, `HTTP_URL` for the HTTP interface on port 8123). The
user may manage further users and grants (`CREATE USER`, `GRANT`), so you can give your applications their own
accounts. Without a password ClickHouse refuses every query.

Keep both ports private unless something outside the server needs the database; "This server only" or one address
(e.g. a private or Interconnect network) keep them off the public internet.

Licence: Apache License 2.0.
