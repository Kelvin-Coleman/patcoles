# Pat Cole's Local Bar & Snacks

Official storefront and private owner workspace for Pat Cole's Local Bar & Snacks, Sebrefo, Ghana.

## Stack

- Next.js App Router
- Neon PostgreSQL for business records
- Neon Auth email one-time codes for owner access
- Vercel hosting

## Required environment variables

Configure these on the **Pat Cole's Vercel project only**:

- `DATABASE_URL` — pooled Neon connection string for the Pat Cole's `neondb` database.
- `NEON_AUTH_BASE_URL` — Neon Auth base URL for this project.
- `NEON_AUTH_COOKIE_SECRET` — a unique random secret of at least 32 characters.
- `OWNER_EMAIL` — the email address authorised for the owner workspace.

Never reuse KAMPESO credentials or database URLs here. Never commit real secrets to this repository.

## Owner workspace status

The owner login and protected API foundation are in place. The private API reads the real menu, orders, expenses, inventory and event records from Neon; expense creation is also supported. The current dashboard screen still contains preview UI in some sections and must be connected to these endpoints and tested before the owner relies on it.

## Business information

- Business: Pat Cole's Local Bar & Snacks
- Location: Sebrefo on the Afienya Road, Ghana
- Phone: 0555132497 / 0203132591
- Payments: cash and Mobile Money
- Orders: customer pickup and delivery
- Prices and package sizes remain configurable and must be confirmed by the owner.
