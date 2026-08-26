#!/bin/bash
# BengalDesk (professional portal) boot script
cd /home/z/my-project

# Mock mode env (site falls back to rich Bengali mock data without Postgres)
cat > .env <<'E'
NEXTAUTH_SECRET="dev-secret-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
E

[ -d node_modules ] || bun install
bunx prisma generate >/dev/null 2>&1 || true
exec bun run dev
