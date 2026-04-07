# Performance Overhaul Plan (Senior Architect & DevOps)

## 🚨 Root Cause Analysis

1. **API Gateway Bottleneck (Critical)**
   - **Current State**: The API Gateway initializes a brand new `httpx.AsyncClient()` for **every single incoming request** (`async with httpx.AsyncClient() as client:`). This destroys connection pooling, forces DNS lookups, and drops HTTP Keep-Alive, adding massive latency per request (often 100ms+ overhead).
   - **Fix**: We will hoist the `httpx.AsyncClient` to the global scope or application state lifecycle (`lifespan` / `on_startup`) to reuse the connection pool across all microservices.

2. **Database Overhead (cv-service)**
   - **Current State**: The `cv-service` uses SQLite without Write-Ahead Logging (WAL) and uses strict synchronous commits. Concurrent reads/writes lock the DB and cause jitter. 
   - **Fix**: Inject SQLAlchemy connection events to enforce `PRAGMA journal_mode=WAL; PRAGMA synchronous=NORMAL; PRAGMA cache_size=-64000;`. This will increase raw IO ops speed by up to 10x.

3. **Frontend Local Lag (Next.js Compilation)**
   - **Current State**: Development mode (`npm run dev`) does On-Demand Compilation using Webpack/Turbopack, which pauses execution to transpile files the first time a route is hit.
   - **Fix**: We will update the Next.js config to ensure the fastest compilers are used (`swcMinify`). But note: True frontend performance can only be verified via `npm run build && npm start`.

## Implementation Tasks (Phase 2)
### TASK 1 [senior-architect]: Gateway Refactor
- Update `api-gateway/main.py`.
- Introduce a singleton `httpx.AsyncClient` connected to FastAPI's `lifespan` manager.

### TASK 2 [backend-specialist]: SQLite WAL & Pragmas
- Update `services/cv-service/main.py` and `services/auth-service/main.py`.
- Apply SQLite optimization PRAGMAS explicitly via SQLAlchemy `@event.listens_for`.

### TASK 3 [frontend-specialist]: React Query Tuning
- Optimize `profile/page.tsx` React Query stale-time. Currently, it defaults to 0, which makes it refetch rapidly if the user changes tabs (window focus refetch). We will set `staleTime: 5 * 60 * 1000` (5 minutes) to avoid redundant API hits.