# VEXLI API

Node.js/Express API for accounts, seller listings, presigned model uploads, moderation, orders and protected downloads.

## Setup
1. Copy `.env.example` to `.env` and configure Postgres, JWT secret and S3-compatible storage.
2. `npm install`
3. `npm start`

## Important production gates
- Uploaded listings enter moderation as `pending`; an admin must approve them.
- Downloads are only issued for paid orders.
- Payment creation intentionally remains disabled until VEXLI receives verified merchant credentials and callback configuration. Never trust a browser redirect as proof of payment.
- Use Cloudflare R2 or another S3-compatible object store for model binaries; Render service filesystems are ephemeral.
- Configure an admin user securely through a controlled provisioning process before opening moderation.
