# Community Blood Donation System

An educational full-stack prototype for fictional donor registration, directory browsing and blood-group-label request simulation.

## Features

- Register fictional donor records and browse a directory.
- Simulate matching group labels and cities through a local JSON API.
- React interface and a lightweight standalone demo.
- Input validation and bounded, in-memory storage.

## Tech Stack

React · TypeScript · Vite · Node.js · HTML/CSS/JavaScript

## Getting Started

Requires Node.js 20+.

**Standalone demo (no dependency installation):**

```bash
npm run demo
```

Open http://127.0.0.1:3001.

**React interface:** run `npm ci`, then `npm run api` and `npm run dev` in separate terminals. Open http://127.0.0.1:3000.

## Testing

```bash
npm test
npm run typecheck
npm run build
```

Two local API tests, production build, type checks and real Chromium tests for both interfaces passed. For browser testing and additional setup details, see [DEVELOPMENT.md](DEVELOPMENT.md).

## Project Structure

| Path | Purpose |
| --- | --- |
| `components/`, `App.tsx` | React UI |
| `server/` | Local model and API |
| `demo/` | Standalone interface |
| `tests/` | Browser smoke test |

Fictional data only; this demo does not contact real donors, assess medical eligibility or provide emergency assistance. Records reset on restart.
