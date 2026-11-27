import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { SignUpForm } from "@/components/sign-up-form";

export default function SignUpPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <Suspense>
        <RedirectIfSignedIn />
      </Suspense>
      <SignUpForm />
    </main>
  );
}

// Already signed in? Skip the form.
async function RedirectIfSignedIn() {
  if (await getSession()) redirect("/dashboard");
  return null;
}
