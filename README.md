# AJ Painting Services website

- `ajmultiservices/`: front end (Vite, React, Tailwind). See its README.
- `backend/`: Express + MongoDB server. Serves the built front end and the API.

## Deploying on Hostinger (Node.js web app)

Hostinger builds and runs the whole repo from its root:

| Setting | Value |
| --- | --- |
| Branch | `website-revamp` (until it is merged into `main`) |
| Root directory | `./` |
| Framework preset | Express (or Other) |
| Node version | 24.x |
| Build command | `npm run build` |
| Entry file | `backend/server.js` |

`npm run build` installs and builds the front end, then installs the backend's production packages.
Set the environment variables listed in `backend/.env.example` in Hostinger's settings, never in the repo.
Hostinger provides `PORT` itself.
