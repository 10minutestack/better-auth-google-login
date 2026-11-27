// Usage: npm run seed
// Creates the six demo users from the video (password for all: password123).
import { auth } from "../src/lib/auth";

const users = [
  { name: "Sarah Chen", email: "sarah.chen@acme.dev" },
  { name: "Marco Rossi", email: "marco@acme.dev" },
  { name: "Lena Fischer", email: "lena.f@acme.dev" },
  { name: "Omar Haddad", email: "omar.h@acme.dev" },
  { name: "Priya Nair", email: "priya@acme.dev" },
  { name: "Alex Morgan", email: "alex@acme.dev" },
];

async function main() {
  for (const u of users) {
    try {
      await auth.api.signUpEmail({ body: { ...u, password: "password123" } });
      console.log(`created ${u.email}`);
    } catch {
      console.log(`skipped ${u.email} (already exists)`);
    }
  }
  process.exit(0);
}

main();
