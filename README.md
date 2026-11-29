# AI hid the admin button. I made myself an admin anyway.

Code for the **10 Minute Stack** video about hidden admin buttons and server actions.
Channel: https://www.youtube.com/@10minutestack

Stack: Next.js 16 (App Router, server actions), Better Auth, Drizzle ORM, Postgres.

## The bug in one sentence

The AI-generated admin panel only *hid* the Admin button from normal users. The `/admin` page and its
"Make admin" server action never checked the role on the server, so any signed-in user could open the page,
or call the action directly, and promote themselves.

## Two commits, before and after

| Commit | What it is |
|---|---|
| `before-fix` (tag) | The AI-generated version: the button is hidden, nothing is checked. |
| `main` | The fix: `requireAdmin()` in the page **and** inside the server action. |

```bash
git checkout before-fix   # see the bug
git checkout main         # see the fix
git diff before-fix main  # two lines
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
npm run make-admin -- priya.nair@acme.dev   # one real admin
npm run dev
```

Open http://localhost:3000 and sign in as `alex@acme.dev` (a normal user).

## Reproduce the bug

All of this runs against **your own local dev server**.

1. As Alex, there's no Admin button on the dashboard. Type `localhost:3000/admin` yourself.
   On `before-fix` the full user table opens, and "Make admin" next to Alex's own email works.
2. Reset Alex: `npm run make-admin -- alex@acme.dev user`
3. View the page source of `/admin`. Each "Make admin" form carries a hidden `$ACTION_ID_...` field and the user's `id`.
4. Send that form yourself, without any page or button:

```bash
bash scripts/replay-action.sh <action-id> <alex-user-id>
```

- Page check only (the "obvious fix"): `POST /admin -> 200`, and Alex is an admin again.
- `main` (check inside the action too): `POST /admin -> 303`, and Alex stays a normal user.

## The fix

```tsx
// src/app/admin/page.tsx
async function makeAdmin(formData: FormData) {
  "use server";
  await requireAdmin();            // the action checks the role itself
  // ...
}

async function UsersTable() {
  await requireAdmin();            // the page checks it next to the data
  // ...
}
```

`requireAdmin()` lives in `src/lib/session.ts`: it reads the session on the server and redirects anyone who isn't an admin.

A server action looks like a normal function in your file, but Next.js exposes it as a public POST endpoint.
Anyone who can load a page that uses it can call it with any arguments. Treat every action like an API route:
check who is calling, and what they're allowed to do, inside the action.

## Three things to remember

1. A hidden button is not a permission check.
2. Check the role on the server, in the page and in every action.
3. Every server action is a public endpoint. Treat it like one.

When AI hides something from the user, ask one question:
**"What happens if someone calls this directly, without the button?"**

## Legal

Security demos are for learning. Only test apps you own.
