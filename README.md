# American Dream Interactive Sales Deck

A high-end, browser-based sales tool built for the American Dream Mall. Designed for screen-shared sales calls and standalone exploration.

## Tech Stack
- **Framework**: Next.js 14 (App Router)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Styling**: Vanilla CSS (CSS Modules)
- **Deployment Ready**: Vercel / Netlify / GitHub Pages

## Design Decisions
- **Luxury Aesthetic**: Dark mode primary theme with metallic gold (#c5a059) accents, inspired by brands like Hermès and Tesla.
- **Cinematic Experience**: Heavy use of video backgrounds and full-screen vertical scrolling (scroll-snap) to capture the scale of the 3M sq ft destination.
- **Non-Linear Navigation**: Custom side-nav allows instant jumping between "The Avenue" (Luxury), "Attractions", and "Events" sections.
- **Data-Driven**: Statistics are highlighted with animated counters to provide immediate commercial proof.

## AI Tools Used
- **Asset Research**: Used AI-fluency to find and verify marketing statistics and public asset URLs.
- **Component Architecture**: AI-assisted design of modular, expandable React components.

## Getting Started
1. `npm install`
2. `npm run dev`
3. View at `localhost:3000`

## Project Structure
- `/src/components/sections`: Individual story beat sections (Hero, Luxury, Stats, etc.)
- `/src/components/Navigation`: Non-linear navigation system.
- `/src/components/DetailModule`: Phase 2 interactive deep-dive system.
