# LocalPRO Listing Command Center

A real estate listing automation platform built as part of the LocalPRO Realty Engineering Internship Challenge.

## What It Does

Agents submit a new home listing through a guided intake form. The system immediately triggers a sequence of automated actions — team notification, marketing copy generation, and media scheduling — and tracks the listing through a visual pipeline from **New Listing** all the way to **Live**.

## Features

### Multi-Step Intake Form
- Step 1: Property details (address, price, beds/baths, sq ft, type)
- Step 2: Listing info (agent name, MLS number, go-live date, description)
- Step 3: Marketing preferences (channels: Email, SMS, Social, MLS)

### Automation Engine
On submission, three actions fire sequentially with live status indicators:

| # | Action | Simulates |
|---|--------|-----------|
| 1 | Team Notified | Slack / SMS alert to internal team |
| 2 | Marketing Copy Generated | AI-generated property description |
| 3 | Media Session Scheduled | Photography appointment booked |

Each action animates through **Pending → Running → Complete** with a timestamp.

### Pipeline Board (Kanban)
Five stages with drag-and-drop between columns:

```
New Listing → In Review → Marketing Live → Showing Active → Live
```

Dragging a listing to **Live** triggers a confetti burst.

### Listing Detail Drawer
Click any listing card to open a slide-in panel with:
- Full property details
- Automation action log with timestamps
- Stage history
- Quick-action buttons (Re-trigger Marketing, Notify Team, Mark Live)

## Tech Stack

- **React** — functional components and hooks
- **@dnd-kit/core** — drag-and-drop between pipeline stages
- **canvas-confetti** — celebration animation on Live
- **Google Fonts** — Playfair Display (headings) + DM Sans (body)
- **CSS-in-JS** — custom design tokens, no external UI library

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── App.jsx                 # Root layout and view routing
├── components/
│   ├── IntakeForm.jsx       # Multi-step listing intake form
│   ├── PipelineBoard.jsx    # Kanban board with drag-and-drop
│   ├── ListingCard.jsx      # Individual listing card
│   ├── AutomationPanel.jsx  # Live automation action log
│   └── DetailDrawer.jsx     # Slide-in listing detail view
└── hooks/
    └── useAutomation.js     # Simulated async automation triggers
```

## Current Limitations (Prototype)

All automations are **simulated on the frontend** to demonstrate the workflow and UX. No data persists between sessions (state lives in React memory only).

In a production system, each action would connect to a real service:

| Action | Production Implementation |
|--------|--------------------------|
| Team Notified | Slack API or Twilio SMS |
| Marketing Copy | Claude API with property details as prompt |
| Media Scheduled | Google Calendar API or Calendly webhook |
| Pipeline state | Supabase, Firebase, or Airtable |
| Listing data | PostgreSQL or equivalent database |

The architecture is intentionally designed so mock functions can be swapped for real API calls without restructuring the components.

## Author

Built for the LocalPRO Realty Engineering / Developer Internship Challenge.
