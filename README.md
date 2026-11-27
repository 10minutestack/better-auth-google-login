# AI said my dashboard was protected. One fake cookie got in.

Code for the **10 Minute Stack** video
**"I Hacked My AI-Built Next.js App With One Fake Cookie"**.
Channel: https://www.youtube.com/@10minutestack

Stack: Next.js 16 (App Router, `proxy.ts`), Better Auth, Drizzle ORM, Postgres.

## The bug in one sentence

The AI-generated `proxy.ts` only checks that a session cookie **exists**.
It never checks that the session is **real**, and the dashboard page trusted it.
So any made-up cookie value opens `/dashboard` and leaks every user's email.

## Two commits, before and after

| Commit | What it is |
|---|---|
| `before-fix` (tag) | The AI-generated version. Vulnerable on purpose. |
| `main` | The fix: `await requireUser()` next to the data. |

```bash
git checkout before-fix   # see the bug
git checkout main         # see the fix
git diff before-fix main  # the whole fix is 2 lines
```

## Run it

You need Node.js 20+ and Docker.

```bash
docker compose up -d          # Postgres on :5432
cp .env.example .env
openssl rand -base64 32       # paste the output into BETTER_AUTH_SECRET in .env
npm install
npm run db:migrate
npm run seed                  # 6 demo users, password: password123
npm run dev
```

Open http://localhost:3000.

## Reproduce the bug

On the `before-fix` tag, with nobody signed in:

**In the browser:** open DevTools (F12), go to the Console and run:

```js
document.cookie = "better-auth.session_token=fake; path=/"
```

Then open http://localhost:3000/dashboard. You see every user's name and email.

**From the terminal:**

```bash
curl -s -H "Cookie: better-auth.session_token=fake" localhost:3000/dashboard \
  | grep -oE "[a-z.]+@acme\.dev" | sort -u
```

Six emails. On `main`, the same command prints nothing.

## The fix

The proxy is a speed bump, not a lock. It does a fast, optimistic check
(is there a cookie?) without touching the database. The real check has to run
on the server, next to the data, where the session is validated:

```tsx
// src/app/dashboard/page.tsx
import { requireUser } from "@/lib/session";

async function Members() {
  await requireUser();                     // validates the session, or redirects
  const members = await db.select().from(user);
  // ...
}
```

`requireUser()` lives in `src/lib/session.ts`. It calls `auth.api.getSession()`,
which looks the session up in the database, and redirects to `/sign-in` if it is
missing or invalid. `cache()` makes sure it runs once per request.

## Three things to remember

1. The proxy only looks at the cookie.
2. Check the session next to the data, in every page, action and route handler that reads private data.
3. Test it yourself with a fake cookie.

When you ask AI to write auth, ask it one more question:
**"Where exactly is the session validated?"**

## Other useful scripts

| Script | What it does |
|---|---|
| `npm run make-admin -- you@example.com` | Gives a user the admin role (used in the next video) |
| `npm run db:studio` | Opens Drizzle Studio to browse the database |

## Legal

Security demos are for learning. Only test apps you own.
