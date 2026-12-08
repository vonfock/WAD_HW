# HW4 Backend

Node.js + Express + PostgreSQL JSON API. Authentication uses JWT only.
The Vue.js frontend lives in `../frontend` and depends on this backend.

## Quick start: order of steps (backend + frontend)

1. **Install the pre-requisites**: Node.js (with npm) and PostgreSQL (pgAdmin is optional).
2. **Create the database** (once). The tables are created automatically, but the database itself is not.
   - pgAdmin: right-click *Databases* -> *Create* -> *Database...* -> name it `testWad`.
   - or psql: `CREATE DATABASE "testWad";`
3. **Configure the backend**:
   ```
   cd hw4/backend
   cp .env.example .env      # on Windows PowerShell: Copy-Item .env.example .env
   ```
   Open `.env` and fill in your values (database password, `JWT_SECRET`). `.env` is gitignored and must never be committed.
4. **Install backend dependencies**:
   ```
   npm install
   ```
5. **Start the backend** (keep this terminal open):
   ```
   npm start
   ```
   Expected output: `Server is listening to port 3000` and `If does not exists, create the "posttable" table`.
   The `posttable` and `users` tables are created automatically on start.
6. **Start the frontend** in a second terminal (see `../frontend/README.md`):
   ```
   cd hw4/frontend
   npm install
   npm run serve
   ```
7. **Open the app** at http://localhost:8080 and sign up / log in.

The backend must be running before you use the frontend, and PostgreSQL must be running before the backend starts.

## Configuration (`.env`)
| Variable | Description | Example |
|---|---|---|
| `DB_USER` | Postgres user | `postgres` |
| `DB_PASSWORD` | Postgres password | *(your password)* |
| `DB_NAME` | Database name | `testWad` |
| `DB_HOST` | Database host | `localhost` |
| `DB_PORT` | Database port | `5432` |
| `JWT_SECRET` | Secret used to sign the JWT tokens | *(a long random string)* |
| `PORT` | Backend port (optional) | `3000` |

Generate a random secret:
```
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Endpoints
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/auth/signup` | no | `{email, password}` -> `{token}` (400 if the user already exists or the fields are empty) |
| POST | `/auth/login` | no | `{email, password}` -> `{token}` (401 if wrong credentials) |
| GET | `/api/posts` | JWT | all posts |
| GET | `/api/posts/:id` | JWT | one post (404 if missing) |
| POST | `/api/posts` | JWT | `{body}` adds a post (the date is set by the database) |
| PUT | `/api/posts/:id` | JWT | `{body}` updates a post |
| DELETE | `/api/posts/:id` | JWT | deletes a post |
| DELETE | `/api/posts` | JWT | deletes all posts |

Send the token as `Authorization: Bearer <token>`. A missing or invalid token returns 401.

## Testing the API without the frontend
`requests.rest` has ready-made requests (VS Code *REST Client* extension).
1. Send *Signup* (or *Login*).
2. Copy the `token` from the response into line 1 (`@token = ...`).
3. Send the other requests. Do not commit a real token.

## Troubleshooting
| Problem | Likely cause / fix |
|---|---|
| `Could not read package.json` | Run `npm` commands inside `hw4/backend`. |
| `password authentication failed` | `DB_PASSWORD` in `.env` does not match your Postgres password. |
| `database "testWad" does not exist` | Create the database (step 2). |
| `client password must be a string` | `.env` is missing or empty. |
| `EADDRINUSE ... 3000` | Another process uses port 3000. Stop it or set `PORT` in `.env`. |
| 401 `Not authenticated` | Missing or expired token, or `JWT_SECRET` changed. Log in again. |
