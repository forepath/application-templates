# Apache CouchDB

Apache CouchDB 3.5 as a single node: a document database with an HTTP/JSON API, map/reduce views, Mango queries and
replication (also to and from offline clients such as PouchDB). It starts with a generated administrator (connection
details `URL`, `HOST`, `PORT`, `USER` and `PASSWORD`) and creates its system databases on the first start.

The hostname is optional: give it one to reach the API and the Fauxton web interface (`/_utils`) over HTTPS, e.g. for
replication from other sites. Keep the port private unless something outside the server needs it unencrypted.

Licence: Apache License 2.0.
