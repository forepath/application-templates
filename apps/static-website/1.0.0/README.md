# Static website

nginx serves the files of your website, for example a finished build or hand-written pages.

**Your files.** Enter the HTTPS address of a Git repository (with an access token for a private one); every
redeployment fetches the newest state of the branch. Without a repository a start page is created: replace the files
in the `app` volume (`/srv/app`). When the files to publish are in a folder of the repository, name it in the advanced
settings.

**What is kept.** The files lie in the `app` volume, the Git data in `repository`. Files you change there stay: when
they conflict with a new state of the repository, the local state is kept and the log of the `source` container says
so. Hidden files (such as `.env`) are never served.

TLS ends at the shared ingress.

Licence: BSD-2-Clause (nginx). Your files keep their own licence.
