# 🎮 XtremeGames MVP

A free online games platform built with React, Supabase, and deployed on Vercel.

## Tech Stack

- **Frontend**: React 18 + Vite 5
- **Database**: Supabase (PostgreSQL)
- **Deployment**: Vercel
- **Styling**: CSS Modules

## Features

- 🔍 Real-time search across all games
- 🏷️ Category filtering (Action, Puzzle, Racing, Sports, Arcade, Strategy, Casual, Platformer, Shooting)
- 🔥 Featured games section + hero banner
- ▶️ In-browser iframe game player with fullscreen support
- 📈 Play count tracking via Supabase RPC
- ⚡ Skeleton loading states
- 📱 Fully responsive

## Setup

### 1. Supabase

1. Go to [supabase.com](https://supabase.com) and open your project
2. Navigate to **SQL Editor**
3. Run `supabase/migrations/001_create_games.sql`
4. Run `supabase/migrations/002_seed_games.sql`
5. Copy your **Project URL** and **anon/public key** from Settings → API

### 2. Local Development

```bash
# Clone & install
git clone https://github.com/YOUR_USERNAME/xtremegames-mvp
cd xtremegames-mvp
npm install

# Set env vars
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# Run dev server
npm run dev
```

### 3. Deploy to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Add environment variables:
   - `VITE_SUPABASE_URL` = your Supabase project URL
   - `VITE_SUPABASE_ANON_KEY` = your Supabase anon key
4. Click **Deploy** 🚀

Every `git push` to `main` auto-deploys.

## Project Structure

```
src/
  components/
    Header.jsx        # Sticky nav + search
    Hero.jsx          # Landing banner with featured games
    CategoryBar.jsx   # Horizontal category filter pills
    GameCard.jsx      # Game thumbnail card with hover overlay
    GamePlayer.jsx    # Full iframe game modal
  pages/
    Home.jsx          # Main page orchestrating all components
  lib/
    supabase.js       # Supabase client + data fetching functions
supabase/
  migrations/
    001_create_games.sql   # Schema + RLS + indexes
    002_seed_games.sql     # 22 seed games across 9 categories
```

## Adding Games

Insert games directly in Supabase SQL Editor or via the dashboard:

```sql
insert into games (title, description, thumbnail_url, game_url, category, tags, featured)
values (
  'My Game',
  'A fun description',
  'https://example.com/thumb.jpg',
  'https://example.com/game/',  -- must be embeddable in iframe
  'Action',
  ARRAY['tag1', 'tag2'],
  false
);
```

## Roadmap

- [ ] User auth (Supabase Auth)
- [ ] Favorites system
- [ ] Game ratings & reviews
- [ ] Game submission form
- [ ] Admin dashboard
- [ ] Infinite scroll pagination
