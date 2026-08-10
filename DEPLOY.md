# ExamHub → GitHub → Render

## Build (use EXACTLY this on Render)

```
Build Command:  npm ci --include=dev && npm run build:render
Start Command:  npm start
```

## Env vars

| Key | Value |
|-----|--------|
| `DATABASE_URL` | Neon Postgres URI |
| `BETTER_AUTH_URL` | `https://www.examhub.shop` (no trailing slash) |
| `BETTER_AUTH_SECRET` | `openssl rand -hex 32` |
| `VITE_AUTH_ENABLED` | `true` |
| `NITRO_PRESET` | `node-server` |
| `NODE_ENV` | `production` |

## Admin

- Email: `minjunnios@gmail.com`
- Password: set at seed / your account password

## Do not

- Do not run plain `npm ci` without `--include=dev` unless deps include vite/nitro
- Do not set `BETTER_AUTH_URL` with a trailing `/`
