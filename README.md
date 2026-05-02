# Notification System Monorepo

This repo contains a full-stack notification system project. It's split into three main packages:

- `frontend/` — Next.js 14 + React 18 + MUI 5 (TypeScript)
- `backend/` — Express 4 (TypeScript)
- `logger/` — Shared async logger package (TypeScript)

## Features
- Notification feed with filters, priority ranking, and read/unread state
- Priority inbox (top N notifications)
- Async logger with retry/backoff, token auth, and 2s flush
- Request logging middleware on backend
- All styling is MUI-only, no Tailwind or ShadCN
- Flat, clean UI (no gradients, no glassmorphism)

## Quickstart

```bash
# Install all dependencies
npm install

# Start the backend (port 4000)
cd backend && npm run dev

# Start the frontend (port 3000)
cd ../frontend && npm run dev
```

## Folder Structure

```
RA2311028010118/
├── backend/      # Express API (TypeScript)
├── frontend/     # Next.js app (TypeScript, MUI)
├── logger/       # Shared logger package
├── Notification_System_Design.md
├── .gitignore
└── README.md
```

## Demo

Below are screenshots of the notification feed and priority inbox in action:

![All Notifications Demo](screenshots/all-notifications-demo.png)

![Priority Inbox Demo](screenshots/priority-inbox-demo.png)

---

If you have any issues, just open an issue or ping me.
