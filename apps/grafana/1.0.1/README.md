# Grafana

Grafana 13.4 (open source edition) for dashboards and alerting on metrics, logs and traces. It starts with a generated
administrator (`ADMIN_USER`, `ADMIN_PASSWORD`): sign in at the web address and change the password in your profile.
The password in the store is only used for the very first start. Dashboards, users and data sources are kept in
Grafana's built-in database in the installation's volume; credentials of data sources are encrypted with a generated
key.

Self sign-up is off by default: invite users from the administration, or switch it on in the store. To read data from
another application of this service (e.g. PostgreSQL, InfluxDB or ClickHouse), use its `HOST` output as the address.

Licence: GNU Affero General Public License v3.0.
