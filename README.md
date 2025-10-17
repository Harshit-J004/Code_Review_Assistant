# Code Review Assistant

An AI-powered tool that automates code reviews with a focus on readability, structure, maintainability, and best practices. It supports two review styles: an empathetic mentoring tone for growth-focused feedback and a standard technical tone for direct, in-depth analysis.

Repository: [Harshit-J004/Code_Review_Assistant](https://github.com/Harshit-J004/Code_Review_Assistant)

Deployed: https://code-review-assistant-swart.vercel.app/

## What it is about (Problem → Solution)

- **Problem**: Manual code reviews are time-consuming and inconsistent. Reviewers frequently miss style, readability, and maintainability issues, and newer developers can feel discouraged by blunt feedback.
- **Solution**: Code Review Assistant analyzes uploaded or pasted code using a Large Language Model (Gemini) and produces a structured review that’s either empathetic (mentoring-first) or standard (technical-first). It highlights issues, explains why they matter, and suggests concrete fixes with code examples.

## Key Features

- **Dual review modes**: Empathetic and Standard
- **Comments optional**: Give focus points (e.g., performance, naming) or leave blank for a general review
- **File upload + paste**: Review `.py`, `.js`, `.ts`, `.jsx`, `.tsx`, `.json`, `.txt`, `.java`, `.c`, `.cpp` and more
- **Export reports**: One-click Markdown report download
- **History**: Revisit the last 20 reviews; load, inspect, or delete items
- **Settings**:
  - Theme toggle (Dark/Light)
  - Auto-save reviews (on/off)
  - Clear entire history

## Architecture Overview

- **Frontend**: React + Vite + Tailwind CSS
- **AI Service**: `src/services/geminiAPI.js` handles prompt construction and calls Gemini 2.0 Flash via Google Generative Language API
- **Environment config**: API key loaded from `.env` as `VITE_GEMINI_API_KEY` (Vite convention)
- **State**: Local React state for editor, review, settings, and history

```
App.jsx
├─ components/
│  ├─ Sidebar.jsx         # Navigation + sections
│  ├─ Header.jsx          # Top bar + export button
│  ├─ CodeEditor.jsx      # File upload + textarea
│  ├─ CommentInput.jsx    # Optional focus comments
│  ├─ ReviewPanel.jsx     # Mode + generate button
│  ├─ HistoryView.jsx     # Load/Delete previous reviews
│  └─ SettingsView.jsx    # Theme, auto-save, clear history
└─ services/
   └─ geminiAPI.js        # Gemini request + prompts
```

## Getting Started

1) Install dependencies
```bash
npm install
```

2) Create `.env` (Vite reads variables prefixed with VITE_)
```env
VITE_GEMINI_API_KEY=your_api_key_here
```
Get an API key from Google AI Studio: `https://makersuite.google.com/app/apikey`.

3) Run the app
```bash
npm run dev
```
Open the shown Local URL (usually `http://localhost:5173`).

## How to Use

1. Paste code or upload a file
2. Optionally add “Review Comments” to direct the AI (e.g., “focus on complexity and naming”)
3. Choose review mode (Empathetic or Standard)
4. Click “Generate Review”
5. Inspect the structured results and export a Markdown report
6. History lets you reload or delete previous reviews; Settings has theme, auto‑save, and clear‑all

## Prompts (Simplified)

- **Empathetic**: Encouraging tone, “the why,” suggested fix with snippet, and small resource links; ends with a motivational summary
- **Standard**: Technical analysis, impact on quality, specific improvements, and best-practices references

## Tech Stack

- React 18, Vite, Tailwind CSS, Lucide Icons
- Google Generative Language API (Gemini 2.0 Flash)

## Security & Privacy

- API key is kept in a local `.env` file and injected at build-time by Vite
- No server or database is required; reviews are stored in-memory only (and can be disabled via auto‑save)
- Do not commit `.env` to version control (see `.gitignore`)

## Roadmap (Nice-to-haves)

- Per-language style guides (PEP 8, Airbnb JS, Google Java) toggles
- Shareable links or PDF export
- Multi-file diff reviews and PR-style comments
- Optional backend for persistence/auth teams

## Contributing

1. Fork this repo
2. Create a feature branch
3. Make changes with clear commit messages
4. Open a pull request

## License

MIT — see `LICENSE` if provided.

---

If you use this in a demo or coursework, you can reference the public repository scaffold here: [Code_Review_Assistant (GitHub)](https://github.com/Harshit-J004/Code_Review_Assistant).
