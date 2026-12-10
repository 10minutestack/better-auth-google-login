# Next.js Login with Google (Better Auth) — and the one-line fix that lets a stranger in

Code for the **10 Minute Stack** video "Next.js Login with Google: Better Auth Setup (2026)".
Channel: https://www.youtube.com/@10minutestack

Stack: Next.js 16 (App Router), Better Auth 1.7, Drizzle ORM, Postgres.

## The bug in one sentence

Users who signed up with email + password get `account_not_linked` when they later click "Continue with Google".
The quick fix AI suggested, `accountLinking.requireLocalEmailVerified: false`, makes the error go away, but it also links
Google to accounts whose email was **never verified**. Anyone can register your Gmail address with a password first, and
when you sign in with Google you land in **their** account, and their password still works (pre-account takeover).

## Two commits, before and after

| Commit | What it is |
|---|---|
| `before-fix` (tag) | Google login + AI's fix: `requireLocalEmailVerified: false` (vulnerable on purpose). |
| `main` | The fix: keep Better Auth's default and require email verification on sign-up. |

```bash
git checkout before-fix   # see the bug
git checkout main         # see the fix
git diff before-fix main
```

## Set up Google login (5 steps)

1. Google Cloud Console → create a project → **Google Auth Platform** → Get started (app name, support email, Audience: External).
2. While the app is in **Testing**, add your own Google account under **Audience → Test users**.
3. **Clients → Create client → Web application**. Authorized redirect URI, exactly:
   `http://localhost:3000/api/auth/callback/google`
4. Copy the client ID and secret into `.env` (never commit it, never paste the secret into a chat):
   ```
   GOOGLE_CLIENT_ID=...
   GOOGLE_CLIENT_SECRET=...
   BETTER_AUTH_URL=http://localhost:3000
   ```
5. `src/lib/auth.ts`: `socialProviders: { google: { clientId, clientSecret } }`;
   client: `authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" })`.

If `BETTER_AUTH_URL` (or the port) doesn't match the redirect URI, Google shows `Error 400: redirect_uri_mismatch`.

## Run it

You need Node.js 20+ and Docker.

```bash
cp .env.example .env            # fill in the values (see above)
docker compose up -d            # Postgres
npm install
npm run db:migrate
npm run dev
```

Demo only: the verification "email" is printed by the dev server (`[verify-email] ...`). In production, send it with your
email provider in `emailVerification.sendVerificationEmail`.

## Try the attack (before-fix)

```bash
git checkout before-fix && npm run dev
# 1. Sign up at /sign-up with YOUR Gmail address and any password ("Mallory Attacker").
# 2. Sign out, then "Continue with Google" with that same Gmail account -> you land in Mallory's account.
# 3. The attacker's password still works:
PASSWORD='the password from step 1' bash scripts/try-password.sh you@gmail.com
```

On `main` the same password returns `403 EMAIL_NOT_VERIFIED`, and Google only links to verified accounts.

## The question to ask your AI

> "What was this check protecting?" — before turning off any check just to make an error go away.

Only test apps you own.
