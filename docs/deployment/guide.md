# Deployment Guide

## 1. Prerequisites

- Node.js 20+
- npm 10+
- MongoDB Atlas or self-hosted MongoDB 7
- Cloudinary account for image hosting
- Optional: OpenAI API key for advanced AI features
- Optional: Twilio for production OTP delivery
- Expo account for Android/iOS builds

## 2. Environment variables

Copy the root `.env.example` to `.env` and populate:

- `MONGODB_URI`
- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`
- `NEXT_PUBLIC_API_URL`
- `EXPO_PUBLIC_API_URL`
- `OPENAI_API_KEY`
- `CLOUDINARY_*`
- `TWILIO_*`

## 3. Local development

From the repo root:

```bash
npm install
npm run dev:api
npm run dev:web
npm run dev:mobile
```

Or use Docker:

```bash
docker compose up --build
```

## 4. Backend hosting

### Option A: Render

- Use [`infra/render.yaml`](../../infra/render.yaml) as the blueprint.
- Set MongoDB Atlas and JWT secrets in Render environment settings.
- Point `NEXT_PUBLIC_API_URL` at the deployed backend.

### Option B: Railway / VPS

- Build the API with `npm --workspace @cu-lf/api run build`
- Start with `npm --workspace @cu-lf/api run start`
- Add reverse proxy TLS via Nginx or Caddy

## 5. Web deployment

- Deploy the Next.js app on Vercel, Render, or Docker-compatible hosting.
- Set `NEXT_PUBLIC_API_URL=https://<api-domain>/api`
- Use `npm --workspace @cu-lf/web run build`

## 6. Android and iOS builds

Use Expo Application Services:

```bash
cd apps/mobile
npm install
eas build -p android --profile preview
eas build -p android --profile production
eas build -p ios --profile production
```

- `preview` generates an internal Android APK.
- `production` generates Android App Bundle and iOS production build.
- Build profiles are defined in [`apps/mobile/eas.json`](../../apps/mobile/eas.json).

## 7. Database setup

- Create MongoDB database `cu-lost-found`
- Add indexes automatically via Mongoose at startup
- Load sample data from [`sample-data/seed.json`](../../sample-data/seed.json) using your preferred import flow

## 8. Production hardening checklist

- Replace dev JWT secrets
- Enforce HTTPS and secure cookies if switching to cookie auth
- Configure Twilio for real OTP delivery
- Configure Cloudinary upload preset or signed upload flow
- Add rate limiting and request logging sink
- Add Sentry or similar observability
- Add CI for lint, test, and build
