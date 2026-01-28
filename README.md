# Ficard

A finance career accelerator that helps you break into Quant, Investment Banking, and Consulting through structured learning paths and smart flashcards.

## What it does

- **Career Tracks** — Structured curricula taking you from basics to advanced topics in quantitative finance, investment banking, and consulting
- **Smart Flashcards** — Uses SM-2 spaced repetition to optimize your review schedule based on how well you know each card
- **Progress Analytics** — Track your retention rates, study streaks, and progress across all tracks
- **AI Tutor** — Generates flashcards from lessons and personalizes content as you learn

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | Next.js 14, React, TypeScript |
| Styling | Tailwind CSS |
| Database | Supabase (Postgres) |
| Auth | Supabase Auth |
| AI | OpenAI API |

## Project Structure

```
ficard/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (auth)/            # Login/signup pages
│   │   ├── dashboard/         # Main dashboard
│   │   ├── tracks/            # Career track pages
│   │   ├── cards/             # Flashcard pages
│   │   └── analytics/         # Progress analytics
│   ├── components/
│   │   ├── ui/                # Reusable UI components
│   │   └── layout/            # Layout components (Sidebar, Header)
│   ├── lib/
│   │   ├── supabase/          # Database clients
│   │   ├── openai/            # AI integration
│   │   └── sm2/               # Spaced repetition algorithm
│   └── types/                 # TypeScript types
├── supabase/
│   └── schema.sql             # Database schema
└── public/                    # Static assets
```

## Getting Started

### Prerequisites

- Node.js 18+
- A Supabase account (free tier works)
- An OpenAI API key

### Setup

1. Clone the repo
```bash
git clone https://github.com/mikailrizvi/Ficard.git
cd Ficard
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp .env.example .env.local
```

Then edit `.env.local`:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
OPENAI_API_KEY=your_openai_key
```

4. Set up the database

Go to your Supabase project → SQL Editor → paste contents of `supabase/schema.sql` → Run

5. Start the dev server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## MVP Features

This is the initial MVP. Current features:

- [x] Landing page
- [x] Dashboard with stats and activity
- [x] Career track listings (Quant, IB, Consulting)
- [x] Flashcard deck browser
- [x] Study session with flip cards and SM-2 rating
- [x] Analytics page with heatmap and charts
- [x] Full Supabase schema with RLS
- [x] SM-2 algorithm implementation
- [x] OpenAI integration for card generation

## Coming Soon

- [ ] User authentication (login/signup)
- [ ] Track detail pages with lessons
- [ ] AI-enhanced lesson content
- [ ] Custom deck creation
- [ ] Card editing
- [ ] Mobile optimization

## License

MIT
