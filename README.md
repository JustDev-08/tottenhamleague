# tottenhamleague

> A Next.js site for displaying Tottenham eFootball league standings, players, and match-related views.

## Overview

This project appears to be a league website focused on presenting player standings and match information for a Tottenham-themed eFootball competition. The app uses the Next.js App Router and a component-driven UI to fetch league data from an external API and render leaderboard-style pages. It is a good fit for publishing competition results, player details, and score tables in a browser.

## Tech Stack

- **Language:** TypeScript
- **Framework / Libraries:** Next.js, React, Radix UI, Recharts
- **Tools:** Tailwind CSS, PostCSS

## Project Structure

```text
tottenhamleague/
|- app/                 # App Router pages and route-level UI
|- components/          # reusable UI components such as tables and modals
|- hooks/               # custom React hooks
|- lib/                 # shared utilities
|- public/              # static assets
|- styles/              # additional styling files
`- testAPI/             # small auxiliary Node/OpenAI test area
```

## Getting Started

### Prerequisites

- Node.js 20+
- npm

### Installation

```bash
git clone https://github.com/JustDev-08/tottenhamleague.git
cd tottenhamleague
npm install
```

### Usage

```bash
npm run dev
```

The home page fetches player data from an external API endpoint, so internet access is required for the standings view to populate.

## License

This project is open source. See the repository for details.

---

README generated automatically and lightly curated from the repository contents.
