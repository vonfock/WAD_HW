# HW4 Frontend

Vue 3 (Vue CLI) single-page app that talks to the Node.js backend in `../backend` using JWT.

## Pre-requisites
- Node.js and npm
- The backend and PostgreSQL are running first. See `../backend/README.md` for the full order of steps.

## Install dependencies
```
cd hw4/frontend
npm install
```

## Run in development mode
```
npm run serve
```
The app opens at http://localhost:8080. The backend is expected at http://localhost:3000.

## Other commands
```
npm run build    # production build into dist/
npm run lint     # lint and fix files
```

## Pages
| Route | Page | Protected |
|---|---|---|
| `/` | All posts (home) | yes (JWT) |
| `/addpost` | Add a post | yes (JWT) |
| `/post/:id` | A single post (update / delete) | yes (JWT) |
| `/signup` | Signup | no |

The login page, contact page, logout and the route guard are still to be added.

## How authentication works
- Signup (and login) returns a JWT from the backend.
- The token is stored in `localStorage` under the key `token`.
- Requests to `/api/...` send it as `Authorization: Bearer <token>`.

## Troubleshooting
| Problem | Likely cause / fix |
|---|---|
| Empty posts list | No token yet (sign up first), the backend is not running, or there are no posts. |
| Network/CORS error in the console | Start the backend (`npm start` in `hw4/backend`). |
| `Request failed: 401` in the console | Missing or invalid token. Sign up or log in again. |
| Port 8080 already in use | Stop the other process; Vue CLI will offer another port. |
