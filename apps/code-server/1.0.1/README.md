# code-server

code-server is Visual Studio Code in the browser: your development environment on a server, reachable from every
device.

**First steps.** Sign in with the password from the outputs. Extensions come from Open VSX. A web server that you
start in the terminal is reachable under `/proxy/PORT/` after signing in.

**Security.** Whoever has the password can run any command in the container, including as administrator of the
container. The container has no access to the server itself.

**What is kept.** Your home folder with projects, settings and extensions is in the `home` volume. Programs that you
install with `apt` are lost when the container is recreated; put such commands into an executable script in
`~/entrypoint.d`, which runs at every start.

TLS ends at the shared ingress.

Licence: MIT (code-server).
