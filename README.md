# Personal AI Portfolio

A lightweight, production-ready portfolio website built as a Week 6 Capstone for a General AI Fluency program. It showcases a profile, projects, skills, education, and resume, and includes a **local AI assistant** that answers questions about the site owner using a JSON knowledge base — no paid AI API required.

## Project Overview

This is a Next.js (App Router) + TypeScript + Tailwind CSS portfolio. All content (profile, projects, skills, education, and the assistant's knowledge base) lives in editable JSON files under `data/`, so the site can be re-purposed for a different person without touching any component code.

The "AI Assistant" on the home page is a chat widget that sends a question to a Next.js Route Handler (`/api/chat`), which searches `data/knowledge.json` for the best keyword match and returns a canned answer. It never calls an external AI model, so the project runs entirely for free with no API keys.

## Features

- **Home** — introduction, featured projects, skills preview, resume/contact buttons, and the AI assistant
- **About** — biography, education, career interests, current learning, and future goals
- **Projects** — project cards with descriptions, tech stacks, and GitHub/demo links
- **Skills** — skills grouped by category (Programming, Web Development, Tools, Currently Learning)
- **Resume** — a summary view of education, skills, projects, and achievements, plus a Download Resume button (`public/resume.pdf`)
- **Contact** — contact details and a client-side form (no email sending in this MVP; see comment in `components/ContactForm.tsx` for how to wire up a real email service later)
- **AI Assistant** — a keyword-search chatbot backed by a local JSON knowledge base, with a modular search function that can be swapped for a real LLM/RAG pipeline later

## Technology Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Data:** Local JSON files (no database)
- **AI Assistant:** Custom keyword-matching search over a local JSON knowledge base (no external API)
- **Deployment:** GitHub + Vercel (free tier)

## Folder Structure

```
personal-ai-portfolio/
├── app/
│   ├── layout.tsx              # Root layout (Navbar + Footer wrapper)
│   ├── page.tsx                # Home page
│   ├── globals.css             # Tailwind base styles
│   ├── about/page.tsx
│   ├── projects/page.tsx
│   ├── skills/page.tsx
│   ├── resume/page.tsx
│   ├── contact/page.tsx
│   └── api/
│       └── chat/route.ts       # AI assistant API route
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Section.tsx
│   ├── ProjectCard.tsx
│   ├── SkillCategoryCard.tsx
│   ├── ChatAssistant.tsx       # Client component for the AI assistant UI
│   └── ContactForm.tsx         # Client component for the contact form
├── lib/
│   └── knowledgeSearch.ts      # Keyword search logic for the AI assistant
├── data/
│   ├── profile.json
│   ├── education.json
│   ├── projects.json
│   ├── skills.json
│   └── knowledge.json          # AI assistant's knowledge base
├── types/
│   └── index.ts                # Shared TypeScript types
├── public/
│   └── resume.pdf              # Downloadable resume (replace with your own)
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## Installation

Requirements: Node.js 18.17 or later, and npm.

```bash
git clone https://github.com/your-username/personal-ai-portfolio.git
cd personal-ai-portfolio
npm install
```

## Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page auto-updates as you edit files.

To build and run a production build locally:

```bash
npm run build
npm run start
```

## Customizing Your Content

Everything shown on the site comes from the JSON files in `data/`. To make this portfolio your own:

1. Edit `data/profile.json` with your name, bio, and links.
2. Edit `data/education.json` with your degrees and achievements.
3. Edit `data/projects.json` with your own projects.
4. Edit `data/skills.json` with your own skills.
5. Edit `data/knowledge.json` to teach the AI assistant about you — add new entries with `keywords` and an `answer` for any question you want it to handle.
6. Replace `public/resume.pdf` with your own resume file (keep the same filename, or update `resumeFile` in `data/profile.json`).

## Deployment (Free, via GitHub + Vercel)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/your-username/personal-ai-portfolio.git
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com) and sign in with GitHub.
   - Click **New Project** and import your `personal-ai-portfolio` repository.
   - Vercel auto-detects Next.js — leave the default build settings as-is.
   - Click **Deploy**. No environment variables or API keys are required.
   - Once deployed, Vercel gives you a free `*.vercel.app` URL you can share.

3. **Redeploying**
   - Any push to your `main` branch automatically triggers a new deployment.

## Future Improvements

- Swap the keyword-matching assistant for a real LLM (e.g. a free-tier hosted model)
- Add Retrieval-Augmented Generation (RAG) so the assistant can cite longer source documents
- Add a blog section for writing about projects and learning
- Add a simple admin dashboard for editing JSON content without touching code
- Add dark mode
- Add privacy-friendly analytics
- Add a visitor counter
- Add full-text search across the site
- Add internationalization (i18n) for multiple languages
- Wire up the contact form to a real email service (e.g. Resend or EmailJS)
