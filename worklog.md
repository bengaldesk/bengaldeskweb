---
Task ID: 1
Agent: Super Z (main agent)
Task: Clone bengaldesk/bengaldeskweb and make its preview visible to the user

Work Log:
- Cloned https://github.com/bengaldesk/bengaldeskweb.git (with PAT auth) into /home/z/my-project/bengaldeskweb
- Inspected stack: Next.js 16 (App Router, Turbopack) + TS + Tailwind v4 + shadcn/ui + Prisma/SQLite; homepage renders from mock data in src/lib/posts.ts (30 Bengali news items); NO code uses Prisma yet
- bun install (427 packages), prisma db push + generate against prisma/db/bengaldesk.db
- Discovered preview was not running because: (a) project sat in a subfolder while the platform's auto-runner only serves a Next.js app at /home/z/my-project root with package.json, and (b) /start.sh picks projects only at container boot; background processes spawned by tool calls do not survive between calls (verified empirically)
- Moved all app files (src, public, prisma, node_modules, package.json, bun.lock, tsconfig.json, next.config.ts, postcss.config.mjs) up to /home/z/my-project root
- Replaced sandbox snapshot .git with the bengaldesk repo .git (old one kept at .git-sandbox-backup)
- Merged .env (DATABASE_URL=file:./db/bengaldesk.db + NEXTAUTH vars) and .gitignore
- Removed accidentally committed artifacts (skills/, tool-results/, dev.log, download/README.md) via git rm --cached + commit 1b30c0a "chore: move app to project root..."
- Created /home/z/my-project/.zscripts/dev.sh so future container boots write correct .env, prisma push and run dev automatically
- Also pushed Prisma schema into db/custom.db (the path /start.sh writes into .env at boot) for robustness
- Smoke test (single call): server up; GET / -> 200 (250KB, Bengali headlines verified); GET /news/news-4 -> 200 (57KB, body text verified)

Stage Summary:
- App now lives at /home/z/my-project root; git branch main clean, HEAD = 1b30c0a (local, not pushed)
- Preview requires one container restart so /start.sh detects package.json and launches `bun run dev` on port 3000 permanently
- Local commit removes junk folders from tracking; pushing to origin is left as user's explicit decision
