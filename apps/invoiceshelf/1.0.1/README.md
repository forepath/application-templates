# InvoiceShelf

InvoiceShelf writes invoices and estimates and keeps track of payments, expenses and taxes.

**First steps.** Sign in with the e-mail address and password from the outputs. Enter your company under Settings,
Company Information, and your mail server under Mail Configuration.

**What is kept.** Receipts, logos and the key of the installation are in the `storage` volume, modules in `modules`,
everything else is in PostgreSQL. PostgreSQL is included or taken from an installed PostgreSQL application of this
service.

Check with your tax adviser whether the invoices meet the requirements of your country, for example for electronic
invoices.

TLS ends at the shared ingress.

Licence: AGPL-3.0 (InvoiceShelf).
