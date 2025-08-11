# Backend - Slack Connect Starter

## Setup
1. cd backend
2. npm install
3. Create a `.env` file (see example below)

### .env example
SLACK_CLIENT_ID=
SLACK_CLIENT_SECRET=
OAUTH_REDIRECT_URI=http://localhost:4000/api/auth/callback
SESSION_SECRET=some_secret
DATABASE_FILE=./data/db.sqlite
PORT=4000

## Run locally
npm run dev

## Notes
- Implement the OAuth routes `/api/auth/url` and `/api/auth/callback`
- Use `better-sqlite3` or `sqlite3` to store tokens and scheduled messages
- Add a cron worker that checks scheduled messages and posts them when due
