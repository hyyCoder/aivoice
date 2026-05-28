# Soniq AI Voice Enhancement

Complete AI-powered audio and video voice enhancement SaaS scaffold built with Next.js, TypeScript, Tailwind CSS, Framer Motion, Node route handlers, WebSockets, Python audio workers, FFmpeg, Prisma/PostgreSQL, and deploy-ready infrastructure.

## What is included

- Premium responsive SaaS UI with dark/light mode, landing, dashboard, upload studio, pricing, features, login/register, API docs, admin, and contact pages.
- Drag-and-drop upload with validation, local preview history, Open Last Project, Open Recent Files, and Open in Browser.
- API routes for uploads, jobs, exports, auth status, admin metrics, health checks, Stripe webhooks, and Razorpay webhooks.
- Queue-ready job model, websocket progress server, retry-friendly processing shape, and rate limiting.
- Python FFmpeg worker with enhancement filters and production slots for RNNoise, Demucs, Whisper, PyTorch/TensorFlow, speech isolation, reverb removal, and mastering.
- Prisma schema for users, projects, audio files, video files, processing jobs, exports, subscriptions, payments, analytics, and notifications.
- Docker, Vercel config, CI workflow, SEO metadata, sitemap, robots, and environment template.

## Quick start

```bash
npm install
npm run dev
```

`npm run dev` auto-detects an available localhost port, prints the URL, starts Next.js with Turbopack, and opens the browser automatically.

## Useful commands

```bash
npm run build
npm run typecheck
npm run dev:ws
npm run ai:worker
npm run docker:up
```

## AI processing pipeline

1. Upload audio/video.
2. Extract audio with FFmpeg.
3. Analyze noise profile.
4. Separate voice from background with RNNoise/Demucs model slots.
5. Apply AI enhancement, EQ, compression, hum reduction, echo/reverb cleanup, breath cleanup, and clarity boost.
6. Normalize loudness.
7. Generate transcript/subtitles with Whisper.
8. Re-render enhanced audio/video export.

## Production notes

- Configure `.env` from `.env.example`.
- Use Supabase/PostgreSQL for data and Cloudinary/S3 for media storage.
- Wire Clerk or Firebase auth at the provider boundary.
- Connect Stripe and Razorpay webhook secrets before accepting payments.
- Run Python workers separately for GPU workloads and call them from background queue consumers.
- Add malware scanning at the upload storage boundary before processing untrusted files.
