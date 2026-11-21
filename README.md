# RENU.exe — Solo Leveling Portfolio

A Flask portfolio with a dark Solo Leveling-inspired system interface, supplied temple background image, and Red AI avatar/chat assistant.

## Run locally
1. Install Python 3.10 or newer.
2. Open this folder in VS Code.
3. Create a virtual environment: `python -m venv .venv`
4. Activate it, then install packages: `python -m pip install -r requirements.txt`
5. Copy `.env.example` to `.env` and add your Gemini API key.
6. Run `python app.py`.
7. Open `http://127.0.0.1:5000`.

## Included assets
- `static/temple-background.png` — background image with a dark overlay in the page CSS.
- `static/red-avatar.png` — Red assistant avatar shown at the bottom-right; click it to open chat.

## Before publishing
- Replace the placeholder email and LinkedIn URL in `templates/index.html` with your own details.
- Keep your real Gemini API key in `.env`; never commit `.env` to GitHub.
- The AI chat needs a valid Gemini API key and internet access.
