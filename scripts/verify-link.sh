#!/bin/bash
# Demo only: the verification "email" is printed by the dev server. Show the newest link.
grep '\[verify-email\]' "${DEV_LOG:-/tmp/nextdev.log}" | tail -1 | awk '{print $2; print $3}'
