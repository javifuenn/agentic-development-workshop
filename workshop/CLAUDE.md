# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A workshop for learning the PRP Framework (PRD → Plan → Implement) using Claude Code. The hands-on project is a full-stack Tutorial CRUD app: **Angular 17** frontend + **Node.js/Express** backend + **MongoDB** (via Docker).

## Running Services

MongoDB runs in Docker; the backend and frontend are started with npm.

```bash
# MongoDB (Docker)
docker start mongodb-bezkoder       # Start
docker stop mongodb-bezkoder        # Stop
docker ps                           # Check status
docker logs mongodb-bezkoder        # View logs

# Backend (port 8080) — run from node-express-mongodb-server/
node .                              # Start server
# or with auto-restart:
npx nodemon server.js

# Frontend (port 8081) — run from angular-17-client/
npx ng serve --port 8081
```

**All three must be running** for the app to work. The frontend is at `http://localhost:8081`, the API at `http://localhost:8080/api/tutorials`.

## Backend Architecture (`node-express-mongodb-server/`)

Standard MVC layout under `app/`:

- `config/db.config.js` — MongoDB connection URL (`mongodb://localhost:27017/bezkoder_db`)
- `models/tutorial.model.js` — Mongoose schema (title, description, published + timestamps). Custom `toJSON` maps `_id` → `id`.
- `models/index.js` — Initializes Mongoose connection, exports the Tutorial model
- `controllers/tutorial.controller.js` — All CRUD handlers; `findAll` supports `?title=` query param (case-insensitive regex)
- `routes/turorial.routes.js` — Mounts routes under `/api/tutorials`
- `server.js` — Entry point; CORS origin locked to `http://localhost:8081`

## Frontend Architecture (`angular-17-client/`)

Module-based Angular 17 (not standalone components). Everything is declared in `AppModule`.

- **Routing** (`app-routing.module.ts`): `/tutorials` → list, `/tutorials/:id` → detail, `/add` → create form
- **Service** (`services/tutorial.service.ts`): single `TutorialService` wrapping `HttpClient`; base URL `http://localhost:8080/api/tutorials`
- **Model** (`models/tutorial.model.ts`): `{ id?, title?, description?, published? }`
- **Components**:
  - `TutorialsListComponent` — lists all, handles title search and bulk delete
  - `AddTutorialComponent` — create form with inline success message
  - `TutorialDetailsComponent` — used both as a side-panel selection (from list) and as a routed edit/delete view

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/tutorials` | Get all (supports `?title=` filter) |
| GET | `/api/tutorials/published` | Get published only |
| GET | `/api/tutorials/:id` | Get one |
| POST | `/api/tutorials` | Create |
| PUT | `/api/tutorials/:id` | Update |
| DELETE | `/api/tutorials/:id` | Delete one |
| DELETE | `/api/tutorials` | Delete all |

## PRP Framework Workflow

```
/prp-prd → /prp-plan → /prp-implement
```

Commands live in `.claude/commands/prp-core/`. For simple changes, skip `/prp-prd` and go straight to `/prp-plan` with a description.

## Making Schema Changes

Any new field requires changes in three places:
1. `node-express-mongodb-server/app/models/tutorial.model.js` — add to Mongoose schema
2. `angular-17-client/src/app/models/tutorial.model.ts` — add to TypeScript interface
3. Frontend component templates (`add-tutorial`, `tutorial-details`) — add form field and display binding

Restart the Node server after model changes; the Angular dev server hot-reloads automatically.
