# Ollama

Ollama führt offene Sprachmodelle auf Ihrem Server aus, sodass Texte ihn nicht verlassen. Anwendungen verwenden die
eigene Schnittstelle oder die mit OpenAI kompatible.

**Erste Schritte.** Das erste Modell wird nach der Installation im Hintergrund geladen. Beispiel: `curl -H
"Authorization: Bearer SCHLUESSEL" https://ihre-adresse/api/chat -d
'{"model":"llama3.2:1b","messages":[{"role":"user","content":"Hallo"}]}'`. Für OpenAI-Clients verwenden Sie die
Adresse mit `/v1` und den Zugriffsschlüssel als API-Schlüssel.

**Weitere Modelle.** Führen Sie `ollama pull NAME` im Terminal des Containers `ollama` aus.

**Geschwindigkeit.** Ohne Grafikkarte antworten nur kleine Modelle schnell. Ein Modell braucht etwa seine Dateigröße
als freien Arbeitsspeicher.

**Was erhalten bleibt.** Modelle liegen im Volume `models`.

Jedes Modell hat seine eigene Lizenz. Prüfen Sie sie vor einer gewerblichen Nutzung.

TLS endet am gemeinsamen Ingress.

Lizenz: MIT (Ollama).
