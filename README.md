# Plassio — The Collector's Salon

An ultra-luxury editorial commerce web application for rare collectibles, featuring curated storytelling, auctions, private treaty listings, and an AI-powered concierge chat built with **React**, **TypeScript**, **Vite**, and **Google Gemini** (`@google/genai`).

## Features & Pages

- **Editorial Landing:** `Hero`, `Spotlight`, `Collections`, `Auction`, and `Atelier` showcase sections.
- **Interactive Pages** (`components/pages/`):
  - `AuctionsPage` — Live/curated auction listings.
  - `ProductDetail` — Detailed collectible view.
  - `PrivateTreaty`, `Valuations`, `Vault`, `Membership`, `Booking`, `Legal`, and `Sitemap`.
- **AI Concierge Chat** (`components/ConciergeChat.tsx`) — Powered by `@google/genai`.
- **Client Storage** (`services/storage.ts`) — Local state persistence utilities.

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- A Google Gemini API key (required for the concierge chat)

### Setup & Run

1. Install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env.local` file with your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
3. Start the dev server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Tech Stack

- **Frontend:** React 19, TypeScript 5.8, Lucide Icons
- **Build Tool:** Vite 6
- **AI SDK:** `@google/genai`
