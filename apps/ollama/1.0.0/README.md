# Ollama

Ollama runs open language models on your server, so that texts do not leave it. Applications use its own interface or
the one compatible with OpenAI.

**First steps.** The first model is downloaded in the background after the installation. Example: `curl -H
"Authorization: Bearer KEY" https://your-address/api/chat -d
'{"model":"llama3.2:1b","messages":[{"role":"user","content":"Hello"}]}'`. For clients of OpenAI use the address with
`/v1` and the access key as the API key.

**More models.** Run `ollama pull NAME` in the terminal of the `ollama` container.

**Performance.** Without a graphics card only small models answer quickly. A model needs about its file size as free
memory.

**What is kept.** Models are in the `models` volume.

Every model has its own licence. Check it before commercial use.

TLS ends at the shared ingress.

Licence: MIT (Ollama).
