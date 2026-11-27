import { Suspense } from "react";
import { desc } from "drizzle-orm";
import { db } from "@/db";
import { user } from "@/db/schema";
import { requireAdmin } from "@/lib/session";

export default function AdminPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-4 p-6">
      <h1 className="text-2xl font-semibold">Admin</h1>
      <Suspense fallback={<p className="text-sm text-zinc-500">Loading...</p>}>
        <UsersTable />
      </Suspense>
    </main>
  );
}

async function UsersTable() {
  // The check lives right next to the data it protects.
  await requireAdmin();
  const users = await db.select().from(user).orderBy(desc(user.createdAt));

  return (
    <table className="w-full text-left text-sm">
      <thead className="text-zinc-500">
        <tr><th className="py-1">Email</th><th>Role</th><th>Joined</th></tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u.id} className="border-t border-zinc-200">
            <td className="py-1">{u.email}</td>
            <td>{u.role}</td>
            <td>{u.createdAt.toLocaleDateString("en-US")}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
