# CU Lost & Found Platform

Production-oriented monorepo for a Chandigarh University lost and found system with:

- `apps/api`: Node.js + Express + MongoDB backend
- `apps/web`: Next.js web experience for students, staff, and admins
- `apps/mobile`: Expo React Native app for Android and iOS
- `packages/shared`: shared types, constants, and demo data

## Features

- University email and phone-based authentication
- OTP verification
- Lost and found reporting
- AI-assisted category, description, and image label suggestions
- Smart text/image/location/time matching
- Natural language search
- Secure masked chat
- Admin moderation and analytics
- Claim verification workflow
- Light and dark UI themes
- English and Hindi-ready content structure

## Quick start

```bash
npm install
cp .env.example .env
npm run dev:api
npm run dev:web
npm run dev:mobile
```

If you prefer containers:

```bash
docker compose up --build
```

## Important docs

- API: [`docs/api/openapi.yaml`](./docs/api/openapi.yaml)
- UI design spec: [`docs/design/ui-system.md`](./docs/design/ui-system.md)
- Deployment guide: [`docs/deployment/guide.md`](./docs/deployment/guide.md)
- Sample dataset: [`sample-data/seed.json`](./sample-data/seed.json)

## Notes

- The backend works with heuristic AI fallbacks when no external AI provider is configured.
- Add `OPENAI_API_KEY` to enable richer AI tagging, summaries, and assistant responses.
- Add Twilio credentials to move OTP from development logging to production SMS.
