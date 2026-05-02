# signin-signup-app

Full-stack web app with JWT authentication and a post-login calculator.

## Stack

| Layer    | Tech                                      |
|----------|-------------------------------------------|
| Backend  | Node.js · Express · TypeScript · bcryptjs · jsonwebtoken |
| Frontend | React 18 · TypeScript · Vite · React Router v6 |

## Project layout

```
signin-signup-app/
├── backend/
│   ├── src/
│   │   ├── index.ts              # Express app entry, CORS, routes
│   │   ├── middleware/auth.ts    # JWT verify middleware + signToken helper
│   │   ├── routes/auth.ts        # POST /signup, POST /signin, GET /me
│   │   └── types/index.ts        # User, JwtPayload, Express augmentation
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

- Users are stored in-memory (a `Map`). Restarting the backend clears all accounts. Replace with a real database for any persistent deployment.
- The Vite dev server proxies `/api/*` to `http://localhost:3001`, so no CORS issues during development.
