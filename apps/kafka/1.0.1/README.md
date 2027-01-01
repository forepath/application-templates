# Apache Kafka

Apache Kafka stores streams of events and passes them on to any number of applications.

**Connect applications.** Publish the port in the settings for this server only or on one address, for example of a
private network or Interconnect. Clients use this address and port with the user and password from the outputs,
`SASL_PLAINTEXT` and `SCRAM-SHA-512`. Kafka tells every client this address, so it must be reachable for them exactly
like this. The connection is not encrypted, therefore it cannot be published to the internet.

**In a swarm.** The port stays private: Kafka can only announce the address of one server. Applications in the same Docker
network use the address in the Docker network from the outputs, with the same user and password.

**Topics.** Create them in the terminal of the container, for example `/opt/kafka/bin/kafka-topics.sh
--bootstrap-server localhost:9094 --create --topic orders`.

**What is kept.** Events are in the `data` volume for the time you choose. This is one node without copies on other
servers.

Licence: Apache-2.0 (Apache Kafka).
