# AutoReply Studio — Backend Starter

Node.js + TypeScript + Fastify + Prisma (PostgreSQL) starter for AutoReply Studio.

## Features
- Data models: Users, Clients, Messages, Quotes, AutoRules
- REST: `/api/messages`, `/api/quotes`
- WhatsApp Webhook stub (Meta Cloud API): `/webhooks/whatsapp`
- OpenAI helper for AI replies (stub)
- Zod-validated env
- Ready for Stripe/SMTP add-ons

## Quick Start

```bash
pnpm i # or npm i / yarn
cp .env.example .env
# edit DATABASE_URL and OPENAI_API_KEY

# init DB
pnpm prisma:generate
pnpm prisma:dev

# dev server
pnpm dev
```

Server: http://localhost:4000

### Test
- Create a message:
```bash
curl -X POST http://localhost:4000/api/messages -H 'Content-Type: application/json' -d '{
  "userId": "demo-user",
  "clientName": "Shiri Cohen",
  "channel": "web",
  "messageText": "כמה עולה עוגה?"
}'
```

- List messages:
```bash
curl 'http://localhost:4000/api/messages?userId=demo-user'
```

## Notes
- Map WhatsApp `value.metadata.display_phone_number` to your `User.id` (multi-tenant).
- Add auth later (JWT/Clerk/NextAuth), and connect a frontend (Next.js or React).
- For PDF: use a service (Documint, APITemplate) or puppeteer/Playwright.

## License
MIT
