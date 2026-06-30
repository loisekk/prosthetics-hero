# Prosthetics Hero

A modern landing page for Prosthetics Hero — simple, smart prosthetics made for people who keep fighting.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling:** Tailwind CSS v4
- **Backend:** Supabase (PostgreSQL + Row Level Security)
- **Routing:** React Router v7
- **Icons:** Lucide React

## Getting Started

```bash
npm install
npm run dev
```

## Environment Variables

Create a `.env.local` file:

```
VITE_SUPABASE_URL=your-project-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## Database Setup

Run the SQL in `supabase/schema.sql` in your Supabase SQL Editor to create the required tables.

## Pages

- `/` — Home with hero video
- `/story` — Company timeline
- `/products` — Product catalog
- `/products/:id` — Product detail + inquiry form
- `/help` — FAQ accordion
- `/support` — Contact form + support tickets
- `/fitting` — Book a free fitting
