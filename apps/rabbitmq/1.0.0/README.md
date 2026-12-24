# RabbitMQ

RabbitMQ 4.4, the message broker for AMQP queues and streams, with a generated user and password (connection details
`URL`, `HOST`, `PORT`, `USER` and `PASSWORD`). The user is an administrator: it may create further users, virtual hosts
and permissions.

The management console is optional: give it a hostname to open it in the browser (sign in with the same user), or
switch it off when you manage the broker from your applications only.

Keep the AMQP port private unless something outside the server needs the broker; "This server only" or one address
(e.g. a private or Interconnect network) keep it off the public internet.

Licence: Mozilla Public License 2.0.
