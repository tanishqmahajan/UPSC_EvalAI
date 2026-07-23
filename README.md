# Dias — UPSC Preparation Workspace

A study platform for UPSC aspirants, built around the part of the exam that decides it:
writing Mains answers. Upload an answer PDF and get it back marked in red ink, keep your
notes in a searchable drive, and ask questions that are answered from your own material
rather than the open internet.

> **Setting up the project or contributing code?** All install, configuration, API, and
> deployment details live in **[CONTRIBUTING.md](CONTRIBUTING.md)**. This page is about
> *what the app does* and *how to use it*.

## What's inside

| Feature | What it does |
| ------- | ------------ |
| **📝 Answer Eval** | Upload a Mains answer PDF (typed or handwritten). It reads every question on the page, evaluates it UPSC-style, and writes red-ink marks + margin comments back onto your PDF, with a score per question. This is the signed-in landing page. |
| **📂 Content** | A personal file drive: folders, upload, move/copy/rename, download, and preview. Mark any PDF "searchable" to feed it into Search & QnA. |
| **🔎 Search** | Semantic search across your indexed PDFs — matches meaning, not keywords. |
| **💬 QnA** | Ask questions and get answers grounded in your own indexed content, with inline citations back to the source page. |
| **📊 Usage & credits** | Your AI-token consumption and a credits balance you can top up in-app. |

### Not currently enabled

The following are built and present in the codebase, but hidden from the app's navigation
and not advertised on the marketing pages. Re-enable them by uncommenting the relevant
entries in [`frontend/app/components/MainMenu.js`](frontend/app/components/MainMenu.js).

| Feature | What it does |
| ------- | ------------ |
| **⚖️ Interview** | A virtual 5-member UPSC board with distinct voices. Turn-based spoken Q&A, a 20–30 min timer, and a final report scored on the 7 official interview qualities. |
| **🎙 Study Recorder** | Record audio, video, screen, or a "call" study session. Uploads stream to storage live and auto-finalize if you close the tab. |
| **🎯 Goals** | A goal tree — goals, sub-tasks (nodes), metrics, templates, dependencies, reminders, and per-goal analytics/forecasts. |
| **📅 Day Tracker** | A day activity tracker with custom categories to log how your time is spent. Formerly the signed-in home page (`/home`). |
| **🧠 Mind Map** | Build and save mind maps to organise topics visually. |
| **🗒 Noter** | Block-based note documents with autosave and full version history. |
| **📈 Analytics** | Dashboards for study and goal progress. |
| **🤖 Voice Assistant** | A hands-free companion that talks with you and can drive the app. |

## How to use

Create an account, and you'll land on Answer Eval. Use the side menu to move between
features — your data is saved to your account.

### Getting started

1. **Sign up** at `/auth/signup` with your name, email, and phone. You'll get a
   one-time code by email — enter it to verify and you're in.
2. You land on **Answer Eval**. Open the side menu for Content, Search, and QnA.

### Answer Eval

1. Enter the **question**, **subject**, and **max marks**, then upload your answer **PDF**.
2. Evaluation runs in the background — no need to wait on the page.
3. Reopen it from **My Answers** to see your score and download the **marked PDF** with
   red-ink corrections and margin comments.

### Content → Search → QnA

These three are one pipeline: material is only searchable once you've indexed it.

1. In **Content**, upload PDFs into folders. Open a file's menu and choose **Make
   searchable**.
2. Once indexed, use **Search** to find passages by meaning.
3. Use **QnA** to ask questions in plain language — answers are grounded only in your
   indexed content and cite the exact source page.

### Usage & credits

**Usage** shows your AI-token consumption and a **credits balance**. Tap **Add credits**
to top up via the in-app payment checkout. You're prompted before an action that would
exhaust your balance, so nothing fails midway.

## Tech at a glance

Next.js (App Router) frontend · FastAPI backend on AWS Lambda · MongoDB · S3 / Backblaze
B2 storage · AWS Textract OCR · OpenAI (chat, realtime voice, TTS, transcription,
embeddings). Full architecture, setup, and deployment: **[CONTRIBUTING.md](CONTRIBUTING.md)**.
