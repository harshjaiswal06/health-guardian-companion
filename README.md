# Health Guardian Companion

A personal dashboard and health assistant to help users track medical records, schedule medication reminders, monitor nutrition, and locate nearby hospitals.

## Key features

- Patient health records and metrics dashboard
- Medicine reminder system with scheduling
- Nutrition planner and meal recommendations
- Nearby hospital finder with map-based search
- Symptom checker and health status cards

## Tech stack

- React + TypeScript
- Vite
- Tailwind CSS + shadcn-ui components
- React Router
- Express backend (Node.js) with MongoDB models
- GitHub Actions (CI + security scanning)

## Quickstart (local)

```bash
# 1) Clone
git clone https://github.com/<your-org>/health-guardian-companion.git
cd health-guardian-companion

# 2) Install dependencies
npm install

# 3) Start frontend dev server
npm run dev

# 4) Start backend (from backend/)
cd backend
npm install
node server.js
```

Open the frontend at `http://localhost:8080` (default Vite port).

## Backend API

The backend server is in `backend/server.js` and exposes routes under:

- `/api/auth`
- `/api/health`
- `/api/hospitals`
- `/api/nutrition`
- `/api/reminders`

## Project structure

- `src/` — React app pages and components
- `src/components/` — UI components and layout
- `src/pages/` — app pages (HealthRecords, HospitalFinder, etc.)
- `backend/` — Express API entry point and routes
- `backend/src/models/` — Mongoose schema models
- `docs/` — setup and architecture docs
- `README.md` — project overview and run instructions

## Documentation

See `docs/setup.md` and `docs/architecture.md` for detailed instructions on setup, architecture, and API behavior.

## Contributing

1. Fork this repo.
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Commit changes and push.
4. Open a pull request with a clear summary and testing steps.

### Developer checks

- `npm run lint`
- `npm run test`
- `npm run build`

## Security and scanning

This repo includes GitHub Actions workflows for:
- Dependency updates via Dependabot
- Security scanning using CodeQL

## Notes

- Remove local `.env` secrets and never commit API keys.
- For production, configure proper environment values in the backend and database connection.

---

If this is your first time running the app, start the backend then the frontend and verify `http://localhost:8080` loads.

