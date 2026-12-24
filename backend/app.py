import json, os, sqlite3
from pathlib import Path
import requests
from flask import Flask, jsonify, request

ROOT = Path(__file__).parent
KNOWLEDGE = (ROOT.parent / "src" / "data.json").read_text(encoding="utf-8")
MODEL = os.getenv("OLLAMA_MODEL", "llama3.2")
SYSTEM = ("You are RED, Renuka's portfolio assistant. Answer only from the facts below. "
          "If the answer is not there, say you don't know. Visitors can view or download "
          "the resume in the Resume section.\n" + KNOWLEDGE)
app = Flask(__name__)

@app.post("/api/chat")
def chat():
    msg = str((request.get_json(silent=True) or {}).get("message", "")).strip()[:500]
    if not msg:
        return jsonify(error="empty"), 400
    try:
        r = requests.post("http://127.0.0.1:11434/api/chat", timeout=120, json={
            "model": MODEL, "stream": False, "options": {"temperature": 0.1, "num_ctx": 4096},
            "messages": [{"role": "system", "content": SYSTEM}, {"role": "user", "content": msg}]})
        r.raise_for_status()
        return jsonify(reply=r.json()["message"]["content"])
    except (requests.RequestException, KeyError, ValueError):
        return jsonify(reply="My local model is offline. Please check that Ollama is running."), 503

@app.post("/api/contact")
def contact():
    d = request.get_json(silent=True) or {}
    values = [str(d.get(k, "")).strip()[:2000] for k in ("name", "email", "message")]
    if not all(values):
        return jsonify(error="missing fields"), 400
    with sqlite3.connect(ROOT / "messages.db") as db:
        db.execute("CREATE TABLE IF NOT EXISTS messages(name, email, message)")
        db.execute("INSERT INTO messages VALUES (?,?,?)", values)
    return jsonify(ok=True)

if __name__ == "__main__":
    app.run(port=5000)
