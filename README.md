# IVX Learn

Live cohort site for IVX Learn: programs, apply, WhatsApp, and a private admin board.

## Local

```bash
cp .env.example .env.local
# Set NEXT_PUBLIC_WHATSAPP_NUMBER, ADMIN_EMAIL, ADMIN_PASSWORD, ADMIN_SECRET (32+ chars in production)
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Admin is at `/admin` (not linked from the public site).

In development, empty `data/applications.json` / `data/payments.json` are seeded with demo rows. Production never seeds.

## Production (Vercel or any serverless host)

JSON files on disk **do not survive deploys**. Do this before you take public applications:

1. Copy `scripts/google-sheet-leads.gs` into Apps Script on a Google Sheet.
2. Set script property `IVX_WEBHOOK_SECRET` to the same value as `GOOGLE_SHEETS_WEBHOOK_SECRET`.
3. Deploy as a web app (execute as you, access anyone).
4. Set `GOOGLE_SHEETS_WEBHOOK_URL` and the secret on the host.
5. Set a real WhatsApp number, site URL, admin credentials, and `ADMIN_SECRET`.

Until the webhook is set, the public apply form refuses submissions in production.

If you run on a VPS with a real disk, you may set `ALLOW_LOCAL_DATA_STORE=1` and skip Sheets. Admin still only sees the local JSON, not the Sheet.

## Scripts

```bash
pnpm lint
pnpm build
pnpm start
```
