# Stage 1

## Notification System Design

so the basic idea here is to build a notification system that fetches notifications from an external evaluation service and displays them on a frontend. the whole thing is split into 3 parts - logger, backend and frontend - all inside one npm workspace so they can share code.

---

### folder structure

```
RA2311028010118/
├── logger/      <- shared logging package
├── backend/     <- express api
├── frontend/    <- next.js app
└── package.json
```

---

### the logger package

i made a separate `logger/` package called `@app/logger` so both frontend and backend can use the same logging code without duplicating anything.

it has a few files:

- `config.ts` - holds the api url and credentials for the eval service, also queue settings like max size and retry count
- `types.ts` - all the typescript types (Stack, Level, LogEntry etc.)
- `auth.ts` - handles getting the access token. it caches it and refreshes before it expires so we dont have to fetch a new one on every log call
- `transport.ts` - actually sends the log to the eval service via a POST request
- `queue.ts` - this is the main part. it keeps logs in a queue and flushes them every 2 seconds. if a send fails it retries with exponential backoff (up to 3 times)
- `index.ts` - exports everything

the main function is just `Log(stack, level, package, message)`. its fire and forget so calling it doesnt block anything.

the queue has a max depth of 500, if it gets full it drops the oldest entry. i chose queue based delivery so that logging never slows down the app.

---

### request logger middleware

this is the main thing for stage 1. its in `backend/src/middleware/requestLogger.ts`.

what it does:
- when a request comes in, it logs the method, path, query params and ip
- it hooks into `res.on('finish')` to log the response status and how long it took
- if status is 5xx it logs as error, 4xx as warn, anything else as info

its registered in server.ts before all the routes so every request goes through it:

```ts
app.use(requestLoggerMiddleware);
```

i used `res.on('finish')` instead of wrapping the handler because that way you get the actual final status code including any error handling that happened.

---

### frontend logging

on the frontend side theres a small wrapper in `frontend/src/lib/logger.ts`. it just pre-fills the stack as 'frontend' so you dont have to pass it every time. errors inside it are swallowed so a logging failure doesnt break the UI.

usage is like:
```ts
logger.info('page', 'page loaded');
logger.error('hook', 'fetch failed');
```

---

### how notifications flow

```
eval service api
     |
  ApiClient  (caches for 30s)
     |
  NotificationsService  (pagination, filtering, priority ranking)
     |
  NotificationsController  (parses query params, returns json)
     |
  /api/notifications  (express routes)
```

the ApiClient caches responses for 30 seconds to avoid hitting the external api on every request. theres also a refresh endpoint to bust the cache manually.

---

### priority ranking

notifications are ranked by type first (placement > result > event) then by timestamp within the same type. the score is calculated as:

```
score = type_weight * 10^13 + timestamp_ms
```

the multiplier makes sure newer events of a lower priority type never outrank older events of a higher priority type. i use a min-heap to get the top N without sorting the whole list.

---

### frontend

the frontend has two pages - one for all notifications with filters and pagination, and one for the priority inbox. read/unread state is stored in localStorage so it persists across navigation without needing a database.

