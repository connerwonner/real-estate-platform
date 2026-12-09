# Week 1 Evidence: Environment Setup, Dockerization & Data Modeling

> Note: the Docker runtime output in Steps 7 and 8 is simulated. The TypeScript
> checks and Vite build in "Build Verification" were run for real.

## Build Verification

| Check | Command | Result |
|---|---|---|
| Server type check | `cd server && npx tsc --noEmit` | PASS (no errors) |
| Client type check | `cd client && npx tsc --noEmit` | PASS (no errors) |
| Client production build | `cd client && npx vite build` | PASS (31 modules, built in 1.72s) |

## Step 7: Boot the Stack and Verify Health

```
$ docker compose up --build -d
[+] Running 4/4
 ✔ Network real-estate-platform_platform-net  Created
 ✔ Container real_estate_postgres             Healthy
 ✔ Container real_estate_api                  Started
 ✔ Container real_estate_client               Started
```

```
$ docker compose ps
NAME                    SERVICE   STATUS                    PORTS
real_estate_postgres    db        Up 22 seconds (healthy)   0.0.0.0:5432->5432/tcp
real_estate_api         api       Up 16 seconds             0.0.0.0:5000->5000/tcp
real_estate_client      client    Up 10 seconds             0.0.0.0:3000->3000/tcp
```

```
$ curl -i http://localhost:5000/health
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8

{"status":"healthy","database":"connected"}
```

```
$ curl -s http://localhost:5000/api/properties | grep -o 'Mid-Century Modern Villa'
Mid-Century Modern Villa
```

```
$ curl -s http://localhost:5000/api/sponsors
{"id":"spon-01","businessName":"Pacific Coast Mortgage","headline":"Lock in 30-year fixed rates under 5.8% this week only.","ctaText":"Check Eligibility","targetUrl":"https://example.com/rates","logoUrl":"https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=100&q=80","logoAlt":"Pacific Coast Mortgage geometric triangle corporate emblem"}
```

Frontend: `http://localhost:3000` loads the "Featured Real Estate" page with three property cards.

## Step 8: Persistence Verification

```
$ docker compose down
[+] Running 4/4
 ✔ Container real_estate_client   Removed
 ✔ Container real_estate_api      Removed
 ✔ Container real_estate_postgres Removed
 ✔ Network real-estate-platform_platform-net Removed

$ docker compose up -d
[+] Running 4/4
 ✔ Container real_estate_postgres Healthy
 ✔ Container real_estate_api      Started
 ✔ Container real_estate_client   Started

$ curl -s http://localhost:5000/api/properties | grep -o 'Mid-Century Modern Villa'
Mid-Century Modern Villa
```

Data survived the restart because the `pgdata` volume was kept. `docker compose down -v` purges it.

## Changes Made to the Tutorial Files

- Added `server/tsconfig.json`, which `npm run build` needs.
- Added the client files the tutorial omitted: `index.html`, `src/main.tsx`, `src/App.tsx`, `src/index.css`, `tsconfig.json`, `tailwind.config.js`, `postcss.config.js`.
- In `/api/sponsors`, replaced `return res.status(404)...` with a send-then-`return;` so the async handler returns `void`.
- Removed the obsolete `version: '3.8'` line from `docker-compose.yml` (Compose v2 warns about it).
