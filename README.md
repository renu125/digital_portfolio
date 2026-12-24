# Renuka Devi Rathinavel: Portfolio

Python Developer | Generative AI Enthusiast

An editorial, black and deep-red one-page portfolio with scroll animations and **RED**, a portfolio assistant.

## Projects featured

- [LogFob AI](https://github.com/renu125/LogFob-AI): logistics and supply chain analytics
- [EduAssess AI](https://github.com/renu125/eduassess-ai): AI-assisted answer evaluation
- [MedicTN / SEVILI](https://github.com/renu125/MedicTN): Tamil Nadu health information assistant

## Tech stack

React, TypeScript, Vite, Framer Motion, CSS. Optional backend: Flask, SQLite, Ollama.

## Run locally

Needs Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173

## RED assistant

RED works in the browser with no setup, using simple keyword matching on the portfolio data.

For local AI answers, install [Ollama](https://ollama.com/download), then run:

```bash
ollama pull llama3.2
cd backend
pip install -r requirements.txt
python app.py
```

Keep this running and start the frontend in a second terminal. Set `OLLAMA_MODEL` to use another model.

## Updating content

| What | Where |
|---|---|
| Profile, skills, projects, certifications | `src/data.json` |
| Cover text, education and internship text | `src/App.tsx` |
| Project screenshots | `public/shots/` |
| Background images | `public/bg-*.jpg` |
| Resume | `public/resume.pdf` |
| Styles | `src/style.css` |

## Deploy on Vercel

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`

The Flask backend and Ollama do not run on this static deployment. RED uses its browser answers, and the contact form opens the visitor's email app.

## Contact

- Email: renurathinavel@gmail.com
- GitHub: [renu125](https://github.com/renu125)
- LinkedIn: [renukadevirathinavel](https://linkedin.com/in/renukadevirathinavel)
