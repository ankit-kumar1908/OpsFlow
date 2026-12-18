# StockPulse Client

This directory contains the StockPulse Next.js frontend.

See the [setup guide](../README.md#getting-started) for API and Cognito configuration.

## Development

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`. Configure the API and AWS Cognito variables documented in `.env.example` before using authenticated features.

## Scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run Next.js lint checks |
