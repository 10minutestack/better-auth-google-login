import { Suspense } from "react";
import { revalidatePath } from "next/cache";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { user } from "@/db/schema";
import { requireAdmin } from "@/lib/session";

// Hiding the Admin button is only UI. Every read and every action checks the role on the server.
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

async function makeAdmin(formData: FormData) {
  "use server";
  await requireAdmin();
  const id = String(formData.get("id"));
  await db.update(user).set({ role: "admin" }).where(eq(user.id, id));
  revalidatePath("/admin");
}

async function UsersTable() {
  await requireAdmin();
  const users = await db.select().from(user).orderBy(desc(user.createdAt));

  return (
    <table className="w-full text-left text-sm">
      <thead className="text-zinc-500">
        <tr><th className="py-1">Email</th><th>Role</th><th></th></tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u.id} className="border-t border-zinc-200">
            <td className="py-2">{u.email}</td>
            <td>{u.role ?? "user"}</td>
            <td className="text-right">
              {u.role !== "admin" && (
                <form action={makeAdmin}>
                  <input type="hidden" name="id" value={u.id} />
                  <button className="btn-secondary">Make admin</button>
                </form>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
