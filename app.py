
import os
from flask import Flask, jsonify, render_template, request
from dotenv import load_dotenv

load_dotenv()
app = Flask(__name__)

client = None
api_key = os.getenv("GEMINI_API_KEY", "").strip()
model = os.getenv("GEMINI_MODEL", "gemini-3.5-flash")

if api_key:
    from google import genai
    client = genai.Client(
    api_key=api_key,
    http_options={"api_version": "v1beta"}
)


@app.get("/")
def home():
    return render_template("index.html")


@app.post("/api/chat")
def chat():
    data = request.get_json(silent=True) or {}
    message = str(data.get("message", "")).strip()

    if not message:
        return jsonify(reply="Type a message first, hunter."), 400

    if len(message) > 4000:
        return jsonify(reply="Please keep your message under 4,000 characters."), 413

    if client is None:
        return jsonify(reply="AI is not configured. Check your .env file."), 503

    prompt = """You are Red, the friendly AI assistant on Renuka Devi's portfolio.
Answer questions about her portfolio honestly and concisely. Never invent details.
Known context: B.Sc. Computer Science graduate (2026); learning Python, NumPy,
Pandas, Machine Learning, Generative AI, RAG, Qdrant, Flask and SQL.
Projects: Omni-Ai, RAG-model and ai-assignment."""

    try:
        result = client.models.generate_content(
            model=model,
            contents=prompt + "\nVisitor: " + message
        )

        reply = getattr(result, "text", None)

        if not reply:
            return jsonify(reply="Red couldn't generate a response. Try again."), 502

        return jsonify(reply=reply.strip())

    except Exception as e:
        app.logger.exception("Gemini request failed")

        error_message = str(e).replace(api_key, "[API KEY HIDDEN]")

        return jsonify(
            reply=f"Gemini Error: {type(e).__name__}: {error_message}"
        ), 502


if __name__ == "__main__":
    app.run(
        host=os.getenv("HOST", "127.0.0.1"),
        port=int(os.getenv("PORT", "5000")),
        debug=os.getenv("FLASK_DEBUG", "false").lower() == "true"
    )
