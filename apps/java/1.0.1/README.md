# Java and Kotlin

Java 25 (OpenJDK, Eclipse Temurin, GPL-2.0 with Classpath Exception) and Kotlin with Gradle or Maven; wrappers of the
project are used when it has them.

**Your code.** Enter the HTTPS address of a Git repository (with an access token for a private one). Every
redeployment fetches the newest state of the branch, installs the dependencies, builds and starts the project. Without
a repository the first start creates a runnable starter project.

**What is kept.** The code with its dependencies, builds and uploads lies in the `app` volume (`/srv/app` in the
container), the Git data in `repository`. Files you change there stay: when they conflict with a new state of the
repository, the local state is kept and the log of the `source` container says so. When you add a repository later,
the files that were there before move to a `previous-<date>` folder in the volume.

**Your application must** listen on port 8080 on all addresses (the variable `PORT` holds it). Commands and further
environment variables are advanced settings. The first start downloads and builds, which can take a few minutes.

TLS ends at the shared ingress.

Licence: Apache-2.0 (Java and Kotlin). Your code keeps its own licence.
