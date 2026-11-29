#!/bin/bash
# Try N sign-ins in a row against OUR OWN local dev server, and print each status code.
# Usage: bash scripts/try-logins.sh [count] [password]   (default: 10 wrong passwords)
N=${1:-10}
for i in $(seq 1 "$N"); do
  PASS=${2:-"guess-$i"}
  code=$(curl -s -o /dev/null -w "%{http_code}" -X POST localhost:3000/api/auth/sign-in/email \
    -H "Content-Type: application/json" -H "Origin: http://localhost:3000" \
    -d "{\"email\":\"alex@acme.dev\",\"password\":\"$PASS\"}")
  case $code in
    200) msg="signed in" ;; 401) msg="wrong password" ;; 429) msg="too many requests" ;; *) msg="" ;;
  esac
  printf "try %2d   %s  %s\n" "$i" "$code" "$msg"
done
