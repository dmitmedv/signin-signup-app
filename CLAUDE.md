# signin-signup-app

Full-stack web app with JWT authentication and a post-login calculator.

## Stack

| Layer    | Tech                                      |
|----------|-------------------------------------------|
| Backend  | Node.js · Express · TypeScript · bcryptjs · jsonwebtoken · better-sqlite3 |
| Frontend | React 18 · TypeScript · Vite · React Router v6 |

## Project layout

```
signin-signup-app/
├── backend/
│   ├── src/
│   │   ├── index.ts              # Express app entry, CORS, routes
│   │   ├── db.ts                 # SQLite connection, table init, prepared statements
│   │   ├── middleware/auth.ts    # JWT verify middleware + signToken helper
│   │   ├── routes/auth.ts        # POST /signup, POST /signin, GET /me
│   │   └── types/index.ts        # JwtPayload, Express augmentation
│   ├── data/
│   │   └── app.db                # SQLite database file (persisted)
│   ├── package.json
│   └── tsconfig.json
└── frontend/
    ├── src/
    │   ├── main.tsx              # React entry point
    │   ├── App.tsx               # BrowserRouter + route definitions
    │   ├── index.css             # Global styles (dark theme)
    │   ├── context/
    │   │   └── AuthContext.tsx   # Auth state, localStorage persistence
    │   ├── components/
    │   │   ├── SignIn.tsx
    │   │   ├── SignUp.tsx
    │   │   ├── Calculator.tsx    # Four-function calculator
    │   │   └── ProtectedRoute.tsx
    │   └── types/index.ts
    ├── index.html
    ├── vite.config.ts            # Proxies /api → localhost:3001
    ├── package.json
    └── tsconfig.json
```

## Getting started

### Install dependencies

```bash
cd backend && npm install
cd ../frontend && npm install
```

### Run in development (two terminals)

```bash
# Terminal 1 – backend (port 3001)
cd backend && npm run dev

# Terminal 2 – frontend (port 5173)
cd frontend && npm run dev
```

Open http://localhost:5173 in your browser.

### Build for production

```bash
cd backend && npm run build   # outputs to backend/dist/
cd frontend && npm run build  # outputs to frontend/dist/
```

## API routes

| Method | Path            | Auth required | Description              |
|--------|-----------------|---------------|--------------------------|
| POST   | /api/auth/signup | No           | Register, returns JWT    |
| POST   | /api/auth/signin | No           | Login, returns JWT       |
| GET    | /api/auth/me     | Yes (Bearer) | Returns current user     |
| GET    | /api/health      | No           | Health check             |

## Auth flow

1. User signs up or signs in → backend returns a JWT (24 h expiry).
2. Frontend stores token + email in `localStorage`.
3. `AuthContext` exposes `isAuthenticated`, `login`, and `logout`.
4. `ProtectedRoute` redirects unauthenticated users to `/signin`.

## Environment variables

| Variable     | Default                          | Notes                          |
|--------------|----------------------------------|--------------------------------|
| `JWT_SECRET` | `dev-secret-change-in-production`| Set a strong secret in prod    |
| `PORT`       | `3001`                           | Backend HTTP port              |

## Notes

- User data is persisted in `backend/data/app.db` (SQLite). The file is created automatically on first run and survives restarts.
- The Vite dev server proxies `/api/*` to `http://localhost:3001`, so no CORS issues during development.
