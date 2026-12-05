# Learnly AI — Beginner-friendly AI Study Assistant

Includes a professional login/sign-up screen, AI tutor, notes, flashcards, AI practice quiz, study planner, Supabase Auth and per-user cloud storage.

## Preview the design
Extract the ZIP and double-click `index.html`. The login page appears first. Click **Explore demo without an account** to test the interface. Demo content is saved in your browser.

## Set up Supabase login and cloud notes
1. Create a project at https://supabase.com/.
2. In Project Settings → API, copy the Project URL and anon/publishable key.
3. In the app, click **Configure Supabase** and paste those two public values.
4. In Supabase → SQL Editor, run `supabase/schema.sql`.
5. In Supabase Authentication settings, configure the allowed site/redirect URLs for your local app.
6. In Learnly, choose **Create account**. Confirm your email if confirmation is enabled, then sign in.

The SQL creates a `study_items` table with Row Level Security. Users can only read and insert their own records. Never put the service-role key in frontend code.

## Enable real AI answers
Install Node.js LTS from https://nodejs.org/.

Open the project folder in VS Code. In a terminal:
```bash
cd backend
copy .env.example .env
npm install
```
Edit `backend/.env` and add your actual AI provider key:
```env
PORT=5000
FRONTEND_ORIGIN=http://localhost:5500
OPENAI_API_KEY=your_real_api_key
OPENAI_MODEL=gpt-4o-mini
```
Keep this secret key only in the backend `.env` file. Start the backend:
```bash
npm run dev
```

Open a second terminal in the project root and start the frontend:
```bash
npx serve . -l 5500
```
Open `http://localhost:5500` in your browser. The frontend sends questions to `http://localhost:5000/api/chat`.

## Folder structure
```text
learnly-ai/
├── index.html
├── README.md
├── frontend/
│   ├── app.js
│   ├── config.js
│   └── styles.css
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── supabase/
    └── schema.sql
```

## Troubleshooting
- Login page: configure Supabase URL and public anon/publishable key.
- Email confirmation: confirm the email before signing in if enabled in Supabase.
- AI says it cannot connect: keep the backend terminal running, verify `OPENAI_API_KEY`, and restart backend after editing `.env`.
- CORS error: set `FRONTEND_ORIGIN` to the exact local frontend address and restart backend.
- Direct `index.html` opening is for preview/demo. Use the local server commands for backend and AI features.
