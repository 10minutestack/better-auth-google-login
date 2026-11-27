import { Suspense } from "react";
import { db } from "@/db";
import { user } from "@/db/schema";
import { SignOutButton } from "@/components/sign-out-button";
import { requireUser } from "@/lib/session";

// /dashboard is already protected by proxy.ts
export default function DashboardPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-4 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Team</h1>
        <SignOutButton />
      </div>
      <Suspense fallback={<p className="text-sm text-zinc-500">Loading...</p>}>
        <Members />
      </Suspense>
    </main>
  );
}

async function Members() {
  await requireUser();
  const members = await db.select().from(user);

  return (
    <ul className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 text-sm">
      {members.map((m) => (
        <li key={m.id} className="flex justify-between px-4 py-3">
          <span className="font-medium">{m.name}</span>
          <span className="text-zinc-500">{m.email}</span>
        </li>
      ))}
    </ul>
  );
}
