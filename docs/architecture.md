# Architecture Overview

Health Guardian Companion has a frontend React app and a lightweight Node.js backend API.

## Frontend

- Built with Vite, React, TypeScript, and Tailwind
- Uses shadcn-ui components for UI patterns
- Routes are handled via React Router (`src/main.tsx`, `src/App.tsx`)
- Pages under `src/pages/` include:
  - `HealthRecords`
  - `HospitalFinder`
  - `MedicineReminder`
  - `NutritionPlanner`
  - `SymptomChecker`

## Backend

- Node/Express server (`backend/server.js`)
- API routes under `backend/src/routes/`
- Data models under `backend/src/models/` (User, Disease, Reminder)
- MongoDB is expected for persistence (or any configured database connection)

## Data flow

1. Frontend calls backend REST API endpoints.
2. Backend queries models and returns JSON.
3. Frontend renders cards and interactive features.
4. Reminders and notification state are managed client side and via API.
