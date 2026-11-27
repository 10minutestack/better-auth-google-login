"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export function SignOutButton() {
  const router = useRouter();
  return (
    <button
      className="btn-secondary"
      onClick={async () => {
        await authClient.signOut({
          fetchOptions: { onSuccess: () => router.push("/sign-in") },
        });
      }}
    >
      Sign out
    </button>
  );
}
