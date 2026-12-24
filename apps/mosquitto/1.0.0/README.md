# Eclipse Mosquitto

Eclipse Mosquitto 2.0, the MQTT broker for IoT devices, sensors and home automation. Anonymous clients are refused:
devices sign in with the generated user and password (connection details `URL`, `HOST`, `PORT`, `USER` and
`PASSWORD`). Retained messages and persistent sessions are kept in the installation's volume. Besides plain MQTT
(port 1883) the broker speaks MQTT over WebSockets (port 9001) for browser clients.

Both listeners are unencrypted: keep them private, or publish them only to one address (e.g. a private or Interconnect
network) unless a TLS proxy sits in front of them.

Licence: Eclipse Public License 2.0 (or, at your choice, the Eclipse Distribution License 1.0).
