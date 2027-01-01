# Typesense

Typesense is a search engine for websites, shops and applications: results while typing, with tolerance for typos.

**First steps.** The outputs contain the address and the administrator key. Example: `curl -H "X-TYPESENSE-API-KEY:
KEY" https://your-address/collections`. For websites create a key that can only search; never put the administrator
key into a web page.

**What is kept.** The index is in the `data` volume and is held in memory while running: plan about two to three times
the size of the searchable text as memory.

TLS ends at the shared ingress.

Licence: GPL-3.0 (Typesense).
