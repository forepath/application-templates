# Garage

Garage is object storage with the S3 interface: applications, backup tools and scripts store files in buckets.

**First steps.** The outputs show the address, the region, a first bucket and its access key. Example: `aws
--endpoint-url https://your-address --region garage s3 ls s3://data`. Use path-style addressing.

**More buckets and keys.** Run commands in the container with the Containers add-on, for example `/garage bucket
create photos`, `/garage key create photos-app` and `/garage bucket allow --read --write photos --key photos-app`.

**What is kept.** Objects are in the `data` volume, their index in `meta`. Back up both together. This is one node
without copies on other servers.

TLS ends at the shared ingress.

Licence: AGPL-3.0 (Garage).
