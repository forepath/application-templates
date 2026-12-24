# MariaDB

MariaDB 12.3 LTS, the MySQL-compatible relational database, with a generated database, user and password (connection
details `URL`, `HOST`, `PORT`, `DATABASE`, `USER` and `PASSWORD`). The root account has its own generated password
(`ROOT_PASSWORD`) for administration, e.g. to create further databases and users. When a later template version brings
a newer MariaDB, the data directory is upgraded automatically on the first start.

Keep the port private unless something outside the server needs the database; "This server only" or one address (e.g.
a private or Interconnect network) keep it off the public internet.

Licence: GNU General Public License v2.0.
