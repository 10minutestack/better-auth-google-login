import { Suspense } from "react";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { requireUser } from "@/lib/session";
import { SignOutButton } from "@/components/sign-out-button";

const label = (providerId: string) =>
  providerId === "credential" ? "Password" : providerId === "google" ? "Google" : providerId;

export default function DashboardPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <SignOutButton />
      </div>
      <Suspense fallback={<p className="text-sm text-zinc-500">Loading...</p>}>
        <Account />
      </Suspense>
    </main>
  );
}

// Who is signed in, and every way they can sign in.
async function Account() {
  const { user } = await requireUser();
  const accounts = await auth.api.listUserAccounts({ headers: await headers() });

  return (
    <section className="rounded-lg border border-zinc-200 p-5 dark:border-zinc-700">
      <p className="text-sm text-zinc-500">Signed in as</p>
      <p id="who" className="text-3xl font-semibold">{user.name}</p>
      <p className="mt-1 text-zinc-500">
        {user.email} · {user.emailVerified ? "verified" : "not verified"}
      </p>
      <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
        <dt className="text-zinc-500">User ID</dt>
        <dd id="uid" className="font-mono">{user.id}</dd>
        <dt className="text-zinc-500">Sign-in methods</dt>
        <dd id="methods">{accounts.map((a) => label(a.providerId)).join(" + ")}</dd>
      </dl>
    </section>
  );
}
