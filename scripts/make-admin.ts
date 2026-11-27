// Usage: npm run make-admin -- you@example.com
import { eq } from "drizzle-orm";
import { db } from "../src/db";
import { user } from "../src/db/schema";

async function main() {
  const email = process.argv[2];
  if (!email) {
    console.error("Usage: npm run make-admin -- <email>");
    process.exit(1);
  }

  const updated = await db
    .update(user)
    .set({ role: "admin" })
    .where(eq(user.email, email))
    .returning({ email: user.email, role: user.role });

  console.log(
    updated.length
      ? `Done: ${updated[0].email} is now ${updated[0].role}`
      : `No user found with email ${email}`,
  );
  process.exit(0);
}

main();
