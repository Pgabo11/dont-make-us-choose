# Nova Rock Petition Site

A simple petition site asking Nova Rock to avoid the All Time Low / A Day To Remember overlap.

## What this includes

- Next.js website
- Petition signing form
- Live signature counter
- Recent fan comments
- Social share buttons
- Supabase database setup
- Beginner-friendly deployment guide

## 1. Install tools

Install Node.js:
https://nodejs.org/

Install VS Code:
https://code.visualstudio.com/

## 2. Create Supabase project

1. Go to Supabase
2. Create a free project
3. Open SQL Editor
4. Paste the contents of `supabase/schema.sql`
5. Click Run

## 3. Add environment variables

Copy `.env.example` to `.env.local`.

Fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

In Supabase, find these under:

Project Settings → API

## 4. Run locally

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## 5. Deploy to Vercel

1. Create a GitHub account if needed
2. Upload this folder to a GitHub repo
3. Go to Vercel
4. Import the repo
5. Add the same environment variables
6. Deploy

## 6. Edit the text

Most copy is in:

```text
app/page.tsx
```

Change the headline, band names, festival wording, or links there.

## Important

Do not attack the festival. Keep the tone respectful and fan-focused.
