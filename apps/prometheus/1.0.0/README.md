# Prometheus

Prometheus queries metrics from applications at fixed intervals, stores them and evaluates alert rules. Grafana shows
them in dashboards.

**Sources.** Enter addresses of metrics (`host:port`, path `/metrics`) in the settings, separated by commas.
Applications with a web address are queried through it. To reach containers of your own projects of the Containers
add-on, select their networks under "Networks". For more, put files into the `rules` volume: `targets/*.yml` for
further sources and `rules/*.yml` for alert rules (`/etc/prometheus` in the container).

**Grafana.** Enter the web address of Prometheus as a data source, with basic authentication and the user and password
from the outputs.

**What is kept.** Metrics are in the `data` volume for the time you choose.

TLS ends at the shared ingress.

Licence: Apache-2.0 (Prometheus).
