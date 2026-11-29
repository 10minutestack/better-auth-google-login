# AI said my login was protected. 12 wrong passwords later, nothing had stopped me.

Code for the **10 Minute Stack** video about login brute force and rate limiting.
Channel: https://www.youtube.com/@10minutestack

Stack: Next.js 16 (App Router), Better Auth, Drizzle ORM, Postgres.

## The bug in one sentence

The AI-generated auth config relied on Better Auth's *default* rate limiting, with a comment saying
it is "on by default in production". That default is `enabled: options.rateLimit?.enabled ?? isProduction`,
so in development (where you build and test every day) there is **no limit at all** on sign-in attempts.

## Two commits, before and after

| Commit | What it is |
|---|---|
| `before-fix` (tag) | The AI-generated version: no explicit rate limit. |
| `main` | The fix: an explicit `rateLimit` block, 5 sign-in attempts per 60 seconds. |

```bash
git checkout before-fix   # see the bug
git checkout main         # see the fix
git diff before-fix main  # the whole fix is one small block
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

`scripts/try-logins.sh` tries a few sign-ins in a row against **your own local dev server** and prints each status code.

```bash
bash scripts/try-logins.sh 10                 # 10 wrong passwords
```

On `before-fix`: ten `401 wrong password` lines. Nothing slows down or locks.

On `main`: five `401`, then `429 too many requests`. Even the right password is refused until the 60-second window passes:

```bash
bash scripts/try-logins.sh 1 password123      # 429 right after the loop, 200 after a minute
```

## The fix

```ts
// src/lib/auth.ts
export const auth = betterAuth({
  // ...
  rateLimit: {
    enabled: true,
    customRules: {
      "/sign-in/email": { window: 60, max: 5 },
      "/sign-up/email": { window: 60, max: 5 },
    },
  },
});
```

`enabled: true` makes the limit the same in every environment. The custom rules make the login
and sign-up endpoints much stricter than the global default.

Note: the limit is keyed by client IP and path. In production behind a proxy or load balancer,
make sure Better Auth sees the real client IP (see "Rate Limit" and "IP address" in the Better Auth docs),
and use a shared storage (database or Redis) if you run more than one server instance.

## Three things to remember

1. "On by default in production" means off everywhere else, including where you test.
2. Set security settings explicitly, so they don't depend on the environment.
3. Test it yourself with a real loop of wrong passwords. It takes ten seconds.

When AI tells you something is on by default, ask one more question:
**"Default under what conditions? In which environment? Checked how?"**

## Legal

Security demos are for learning. Only test apps you own.
