# ERPNext

ERPNext covers accounting, purchasing, sales, stock, production, projects and customers in one application.

**First steps.** The first start sets up the database, which takes up to ten minutes. Sign in as `Administrator` with
the password from the outputs; an assistant then asks for company, country and chart of accounts.

**What is kept.** Files, backups and the encryption key are in the `sites` volume, records in the included MariaDB.
Back up both together. `bench --site site backup` in the terminal of the `erpnext` container writes a backup into the
`sites` volume.

MariaDB needs special settings for ERPNext, so an installed MariaDB cannot be used. Check with your tax adviser
whether the accounting meets the requirements of your country.

TLS ends at the shared ingress.

Licence: GPL-3.0 (ERPNext).
