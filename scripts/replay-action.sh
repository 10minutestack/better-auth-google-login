#!/bin/bash
# Sends the "Make admin" form straight to the server action, signed in as Alex (a normal user).
# No admin page, no button. Only test apps you own.
# Usage: bash scripts/replay-action.sh <action-id> <user-id>
ACTION=$1; TARGET=$2; JAR=$(mktemp)
curl -s -c "$JAR" -o /dev/null -X POST localhost:3000/api/auth/sign-in/email \
  -H "Content-Type: application/json" -H "Origin: http://localhost:3000" \
  -d "{\"email\":\"alex@acme.dev\",\"password\":\"${ALEX_PASSWORD:-password123}\"}"
code=$(curl -s -b "$JAR" -o /dev/null -w "%{http_code}" -X POST localhost:3000/admin \
  -H "Origin: http://localhost:3000" -F "\$ACTION_ID_$ACTION=" -F "id=$TARGET")
echo "POST /admin  ->  $code"
rm -f "$JAR"
