# Community Blood Donation System

An educational web prototype for practicing donation coordination workflows. All data is **fictional**. The demo does not contact donors, assess medical compatibility or eligibility, guarantee availability, or provide emergency medical assistance. For an actual emergency, contact local emergency services or a healthcare professional.

## Quick start: standalone local demo

Requires Node.js 20 or newer. The standalone interface and API use Node's built-in modules and require **no npm dependency installation, database, network service or credentials**.

```bash
npm run demo
```

Open http://127.0.0.1:3001. The server listens only on loopback by default; stop it with Ctrl+C.

- Seed four fictional records; register new synthetic donors without entering personal details.
- Browse the fictional directory.
- Simulate an exact blood-group-label and city match against fictional records. A count is not an assessment of real compatibility or availability; the API returns `notified: 0` on every simulation.
- Records are in memory, limited to 100, and reset at server restart.

### Tests

```bash
npm test
```

The Node tests cover model logic, input/schema validation, the HTTP API, error returns, and a static page response. They run locally without any package installation.

## React/TypeScript variant

The React interface implements the same local API workflow with hash-based navigation. Install the existing project dependencies using the committed lockfile:

```bash
npm ci
```

Run `npm run api` in one terminal, then `npm run dev` in another. Open http://127.0.0.1:3000. Vite proxies `/api` to the loopback server. Run `npm run typecheck` and `npm run build` with dependencies installed.

**Verification:** The dependency-free model and HTTP tests were run with Node.js 24. The React implementation's missing component files and incorrect imports were restored. React dependency installation, full TypeScript compilation and the Vite build still need verification where the existing npm dependencies are available. No claim of a production-ready application or live emergency delivery is made.

## Layout

| File | Purpose |
| --- | --- |
| `App.tsx`, `components/`, `EmergencyRequestForm.tsx` | React navigation, home, fictional registration, directory, simulation |
| `api.ts`, `types.ts`, `constants.ts` | React API client, model types and blood group labels |
| `server/api.mjs` | Local in-memory simulation and HTTP JSON endpoints |
| `server/start.mjs` | Loopback HTTP server and standalone static UI |
| `server/api.test.mjs` | Node built-in unit and HTTP integration tests |
| `demo/` | Dependency-free HTML, CSS and JavaScript interface |

## Privacy and safety

No real donor names, phone numbers, patient data or credentials are requested. The API rejects unrecognized fields and limits accepted inputs to fictional enumerations. There is no Twilio/SMS, external AI provider, or messaging integration. The Vite configuration no longer injects API keys into browser code. Existing tracked configuration is not needed for this demo; never put actual secrets into public source control. Rotate any active credential that was previously committed. This local simulation is **not suitable for public deployment or medical operations**.
