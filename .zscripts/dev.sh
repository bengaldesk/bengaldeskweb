#!/bin/bash
# BengalDesk dev boot script — ensures correct env before starting
cd /home/z/my-project

cat > .env <<'E'
DATABASE_URL="file:./db/bengaldesk.db"
NEXTAUTH_SECRET="dev-secret-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
E

if [ ! -d node_modules ]; then bun install; fi
bunx prisma generate >/dev/null 2>&1 || true
bun run db:push >/dev/null 2>&1 || true
exec bun run dev
