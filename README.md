# GetMyServ – Request a Quote (Frontend)

This is the frontend repository for the **GetMyServ Junior Full Stack Developer** skill assessment.

It is a small, mobile-friendly **Request a Quote** interface built with Next.js, React, and TypeScript. Users can browse active service requests, filter by category, check the real quote count for each request, and submit a new request with a title, category, budget in AED, and city.

## Features

- Request listing (newest first) showing title, category, budget in AED, city, posted date, and actual quote count from PostgreSQL.
- Category filter (`All`, `Cleaning`, `Plumbing`, `Electrical`, `AC Maintenance`, `Moving`, `Painting`, `Handyman`, `Carpentry`).
- Create Request form with inline validation, disabled/submitting state to prevent double submits, and clear success/error feedback.
- Loading skeletons, empty states (filter-aware), and retryable error states if the backend is offline or times out (`12s` `AbortController` timeout).
- Official GetMyServ SVG logo (`public/getmyserv-logo.svg`) and brand green (`#019424`).
- Responsive layout across desktop, tablet, and mobile (`900px` and `600px` breakpoints) with `prefers-reduced-motion` support.

## Tech Stack

- Next.js `15.2.9` (App Router)
- React `19`
- TypeScript `5.7.3`
- Plain CSS (`app/globals.css`)

## Folder Structure

```text
.
├── app/
│   ├── globals.css          # Theme variables, animations, responsive styles
│   ├── layout.tsx           # Root layout, metadata, favicon
│   └── page.tsx             # Main page coordinating filter, list, and form
├── components/
│   ├── CategoryFilter.tsx   # Category filter buttons
│   ├── Header.tsx           # Brand header with official logo
│   ├── RequestCard.tsx      # Single request card + real quote count
│   ├── RequestForm.tsx      # Controlled form with validation & submit state
│   └── RequestList.tsx      # Loading skeletons, error, empty, and list states
├── lib/
│   ├── api.ts               # fetchRequests() & createRequest() with timeout
│   └── constants.ts         # Shared categories & API_BASE_URL
├── public/
│   └── getmyserv-logo.svg   # Official GetMyServ logo
├── types/
│   └── request.ts           # TypeScript interfaces
├── .env.example
├── .gitignore
├── next.config.ts
├── tsconfig.json
└── package.json
```

## Prerequisites

- Node.js `v18+` (tested on `v24.19.0`)
- npm
- Running GetMyServ backend API (see the backend repository below)

## Setup & Local Run

```bash
npm install
```

Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npm run build
npm start
```

## Backend API Configuration

This frontend expects the backend Express API at `NEXT_PUBLIC_API_URL` (defaults to `http://localhost:5000`):
- `GET {NEXT_PUBLIC_API_URL}/api/requests`
- `GET {NEXT_PUBLIC_API_URL}/api/requests?category=<Category>`
- `POST {NEXT_PUBLIC_API_URL}/api/requests`

When deploying to **Vercel**:
- Set `NEXT_PUBLIC_API_URL` in Project Settings → Environment Variables to your deployed backend URL (do **not** use `localhost` in production).
- Set `FRONTEND_URL` on the backend to your deployed Vercel URL so CORS allows requests.

## Related Links

- **Backend Repository**: https://github.com/anas-byte-dev/Request_a_Quote_Backend
- **Live URL**: Not deployed yet
- **AI Usage Disclosure**: See [`AI_USAGE_DISCLOSURE.md`](./AI_USAGE_DISCLOSURE.md)
