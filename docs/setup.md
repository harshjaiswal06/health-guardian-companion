# Setup Guide

## Prerequisites

- Node.js 18+ and npm
- Git

## Local development

```bash
git clone https://github.com/<your-org>/health-guardian-companion.git
cd health-guardian-companion
npm install
npm run dev
```

Then from `backend/`:

```bash
cd backend
npm install
node server.js
```

Open `http://localhost:8080`.

## CI and checks

- `npm run lint`
- `npm run test`
- `npm run build`
