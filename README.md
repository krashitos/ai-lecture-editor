# Lectura AI - AI Lecture Recording Editor

Lectura AI is a professional, automated video editor powered by AI, designed specifically for lecture recordings. It simplifies post-production by handling the tedious work of editing so you can focus on teaching.

## Key Features
- **Silence Stripper**: Automatically detects and ignores non-speech audio segments.
- **AI Captions**: Generates high-quality subtitles and transcripts.
- **Smart Highlights**: Identifies crucial moments and generates short-form clips.
- **Academic Sleek Design**: A modern, premium UI tailored for educational professionals.

## Tech Stack
- **Frontend**: Vanilla HTML5, CSS3 (Glassmorphism), JavaScript (ES6).
- **Backend**: Python (Flask) running as Vercel Serverless Functions.
- **AI Integration**: Custom analysis logic (extendable to Gemini/Groq/etc.).

## How to Run
1. Clone the repository.
2. Install dependencies: `pip install -r requirements.txt`.
3. Start the dev server: `python api/index.py` (for backend) and open `index.html` in your browser.
4. For Vercel: Connect your repo to Vercel and it will auto-deploy using `vercel.json`.

## Goals & Compliance
This project follows strictly the `tasks.md` and `final_tasks.md` workflow for the BH project suite. It is designed to be:
- **Fast**: Loads in < 2s.
- **Functional**: Real video processing UI.
- **Premium**: High-end UX/UI aesthetic.
