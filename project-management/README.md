# StockPulse

StockPulse helps product teams plan projects, assign tasks and track progress. A project can be viewed as a board, list, table or Gantt timeline.

## Key features

- Create projects and tasks, then drag cards between status columns.
- Review task charts on the dashboard and browse personal work by priority.
- Search projects, tasks and users with at least three characters.
- Browse teams and users, inspect your linked profile and switch themes.
- Sign up, sign in and sign out through Amazon Cognito.

## Architecture and stack

The Next.js 14 App Router client uses React 18 and TypeScript. Redux Toolkit and Redux Persist manage interface state. RTK Query sends REST requests with the available Cognito access token from AWS Amplify. Tailwind CSS, Material UI Data Grid, Lucide, React DnD, Recharts and Gantt Task React provide the interface.

The Node.js Express API routes requests under `/projects`, `/tasks`, `/users`, `/teams` and `/search` to TypeScript controllers. Prisma maps those operations to PostgreSQL. The project includes [private EC2 development notes](server/aws-ec2-instructions.md) and a PM2 development configuration.

**Keep the API private.** Express binds to all interfaces, allows cross-origin requests and does not verify bearer tokens or enforce per-user access. Protect the service before exposing it to other networks.

## Project structure

```text
client/
  public/               Images and logo
  src/app/              Routes, layout, authentication and Redux providers
  src/components/       Navigation, cards and dialogs
  src/state/            UI state and REST queries
server/
  src/index.ts          Express entry point
  src/routes/           HTTP endpoints
  src/controllers/      Request handlers
  prisma/schema.prisma  PostgreSQL models
  prisma/migrations/    Versioned schema changes
  prisma/seedData/      Sample records
  ecosystem.config.js   PM2 configuration
```

## Getting started

Use Node.js 22, npm, PostgreSQL and a Cognito user pool with a public browser app client. Configure username sign-in and email collection for the registration form. Start in the repository root after cloning.

```sh
npm ci --prefix client
npm ci --prefix server
```

For a fresh checkout, copy each example only if the destination is missing. In PowerShell use `Copy-Item` in place of `cp`.

```sh
cp client/.env.example client/.env.local
cp server/.env.example server/.env
```

### Environment variables

Edit the two local files. All `NEXT_PUBLIC_` values are visible to browsers and must be set before building.

| File | Variable | Required | Purpose |
| --- | --- | --- | --- |
| client/.env.local | `NEXT_PUBLIC_API_BASE_URL` | Yes | API origin, typically `http://localhost:8000` |
| client/.env.local | `NEXT_PUBLIC_COGNITO_USER_POOL_ID` | Yes | Cognito user pool ID |
| client/.env.local | `NEXT_PUBLIC_COGNITO_USER_POOL_CLIENT_ID` | Yes | Public app client ID |
| server/.env | `DATABASE_URL` | Yes | Private PostgreSQL connection string for Prisma |
| server/.env | `PORT` | No | Use 8000 locally. The code fallback of 3000 conflicts with Next.js. |

### Database and local servers

Create an empty local PostgreSQL database and give its owner permission to create tables. Set `DATABASE_URL` to that database. Verify the destination before applying the existing migrations.

```sh
cd server
npx prisma generate
npx prisma migrate deploy
npm run dev
```

In a second terminal from the repository root, run `npm run dev --prefix client` and open [StockPulse](http://localhost:3000). A signed-in user needs an application user record with a matching Cognito subject in `cognitoId`. The API provides `POST /users` with `username`, `cognitoId` and an existing `teamId`. Provision a team first. Automatic account synchronization is outside this repository.

## Available scripts and verification

Run commands inside the indicated package.

| Command | Client | Server |
| --- | --- | --- |
| `npm run dev` | Next.js development server | Build and watch with TypeScript and nodemon |
| `npm run build` | Production build | Clean dist and compile TypeScript |
| `npm start` | Serve a completed build | Build and run dist/src/index.js |
| `npm run lint` | Next.js ESLint checks | Unavailable |
| `npm run seed` | Unavailable | **Attempts to delete existing records** before loading sample data. Use only on a disposable database. |

Run `npx tsc --noEmit` in both packages and `npx prisma validate` in server. Neither package defines an automated test suite. For a manual check, sign in, create a task, move it on the board and reload to verify persistence.

## Current limitations

- Dashboard task charts use project ID 1. An empty database has no sample projects or teams.
- Profile and attachment images depend on a fixed external S3 host. The client build fetches Inter from Google Fonts.
- The API returns internal error messages to callers. Review error handling, access control and input validation before deployment.

## License and attribution

Based on the [upstream project management dashboard](https://github.com/ed-roh/project-management) and its [tutorial](https://www.youtube.com/watch?v=KAV8vo7hGAo). The server package declares ISC. There is no repository-wide license file. Confirm redistribution rights for the code and images before publishing.
