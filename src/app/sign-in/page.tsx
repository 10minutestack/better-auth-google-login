import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { SignInForm } from "@/components/sign-in-form";

export default function SignInPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <Suspense>
        <RedirectIfSignedIn />
      </Suspense>
      <SignInForm />
    </main>
  );
}

// Already signed in? Skip the form.
async function RedirectIfSignedIn() {
  if (await getSession()) redirect("/dashboard");
  return null;
}
