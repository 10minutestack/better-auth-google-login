"use client";

import { authClient } from "@/lib/auth-client";

export function GoogleButton({ label = "Continue with Google" }: { label?: string }) {
  return (
    <button
      type="button"
      className="btn-secondary w-full"
      onClick={() =>
        authClient.signIn.social({
          provider: "google",
          callbackURL: "/dashboard", // where to land after a successful sign-in
        })
      }
    >
      {label}
    </button>
  );
}
