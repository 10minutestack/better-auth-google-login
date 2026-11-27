import { Suspense } from "react";
import Link from "next/link";
import { getSession } from "@/lib/session";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-6">
      <h1 className="text-3xl font-semibold">Better Auth + Next.js</h1>
      <Suspense fallback={<div className="h-10" />}>
        <Status />
      </Suspense>
    </main>
  );
}

async function Status() {
  const session = await getSession();
  if (session) {
    return (
      <Link href="/dashboard" className="btn-primary">
        Go to dashboard ({session.user.email})
      </Link>
    );
  }
  return (
    <div className="flex gap-3">
      <Link href="/sign-in" className="btn-secondary">Sign in</Link>
      <Link href="/sign-up" className="btn-primary">Sign up</Link>
    </div>
  );
}
