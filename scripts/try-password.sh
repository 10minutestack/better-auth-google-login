#!/bin/bash
# Sign in with an email + password the way anyone can: one POST request.
# Usage: PASSWORD=... bash scripts/try-password.sh <email>
res=$(curl -s -w '\n%{http_code}' -X POST http://localhost:3000/api/auth/sign-in/email \
  -H 'Content-Type: application/json' -H 'Origin: http://localhost:3000' \
  -d "{\"email\":\"$1\",\"password\":\"$PASSWORD\"}")
code=$(tail -n1 <<<"$res"); body=$(head -n-1 <<<"$res")
echo "POST /sign-in/email -> $code"
node -e 'try { const j = JSON.parse(process.argv[1]);
  console.log(j.user ? `signed in as: ${j.user.name}  (id ${j.user.id})` : (j.code || j.message)); }
  catch { console.log(process.argv[1]); }' "$body"
