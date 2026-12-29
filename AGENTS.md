# NFL Odds Tracker

Express + MongoDB API that polls The Odds API for NFL spreads and totals, with a Create React App frontend that shows the current week's games.

## Layout

- `backend/`: `server.js` (app, cron jobs), `services/oddsService.js` (API fetch and transform), `controllers/oddsController.js`, `models/Game.js`
- `frontend/`: `src/App.js` loads `/api/odds/current-week` and posts to `/api/odds/update`

## Run locally

There is no root `package.json`. Install and run each side in its own terminal.

```sh
cd backend && npm install && npm run dev    # needs backend/.env, see .env.example
cd frontend && npm install && npm start
```

Set `PORT=5001` in `backend/.env`. The frontend dev proxy points to 5001, but `.env.example` and the server default say 5000, so the defaults do not connect.

## Before you finish a change

- There are no automated tests. For the backend, start it and check `GET /api/health`. For the frontend, run `npm run build`.
- Starting the backend with a real `ODDS_API_KEY` spends API quota: it fetches 3 seconds after boot, then every 5 minutes Thursday to Monday. Leave the key as `your_api_key_here` unless the change needs live data.
- The boot fetch skips that placeholder key, but the cron jobs do not, so failed updates in the log are expected without a key.

## Known problems

Do not fix these as a side effect of other work.

- `calculateNFLWeek` hardcodes the 2024 season start (`2024-09-05`), so 2025 and later games are all saved as week 18. `/api/odds/week/:week` is wrong for those seasons. `/current-week` filters by date and is not affected.
- The upsert logic is duplicated in `server.js` and `oddsController.js`. Change both or neither.

## Deployment

Railway builds `backend/` using `railway.toml` and `nixpacks.toml`. The live frontend linked from the GitHub page is on Vercel. Wherever it is hosted, set `REACT_APP_API_URL` to the backend URL.
