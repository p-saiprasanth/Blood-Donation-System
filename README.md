# Community Blood Donation System

An early-stage React and TypeScript web application prototype for community blood donation coordination. Its intended workflow is donor registration, donor listing and requests for emergency blood donation.

## Current implementation

- React Router routes for a home page, donor registration, emergency request and donor listing.
- TypeScript models for donors, blood groups and notifications.
- An emergency request form accepting blood group, city and hospital, with pending, success, error and cancellation states.
- The form expects a separate API that receives a request and returns matching donor notification results.

## Repository layout

| File | Purpose |
| --- | --- |
| `App.tsx` | Application routes and notification state |
| `EmergencyRequestForm.tsx` | Emergency request form and request logic |
| `types.ts`, `constants.ts` | Shared types and configuration |
| `vite.config.ts`, `package.json` | Vite build and application dependencies |

## Development

Use Node.js and npm. Install dependencies using the committed lockfile:

```bash
npm ci
npm run dev
```

The Vite configuration specifies port 3000.

**Development status:** this checkout is incomplete. Several components imported by the application are not present in the repository, and the expected emergency notification API server is not included. A successful end-to-end build, donor matching or message delivery cannot currently be guaranteed. Restore these components and the API before attempting full integration testing.

## Privacy and safety

Use fictional donor data only. This is an educational prototype, not an operational emergency medical service. Real donor contact information must be protected, and API credentials should be stored securely on the server rather than exposed to browser code or source control.
