import { z } from "zod";

// Fail fast at startup with a clear message instead of a vague runtime error later.
const schema = z.object({
  DATABASE_URL: z.string().min(1),
  BETTER_AUTH_SECRET: z.string().min(32, "Generate one with: openssl rand -base64 32"),
  BETTER_AUTH_URL: z.url(),
  GOOGLE_CLIENT_ID: z.string().min(1, "Create an OAuth client in Google Cloud Console"),
  GOOGLE_CLIENT_SECRET: z.string().min(1, "Create an OAuth client in Google Cloud Console"),
});

export const env = schema.parse(process.env);
