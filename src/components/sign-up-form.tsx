"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { GoogleButton } from "@/components/google-button";

export function SignUpForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [info, setInfo] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);

    const form = new FormData(e.currentTarget);
    const { data, error } = await authClient.signUp.email({
      name: String(form.get("name")),
      email: String(form.get("email")),
      password: String(form.get("password")),
    });

    setPending(false);
    if (error) {
      setError(error.message ?? "Something went wrong");
      return;
    }
    if (!data?.token) {
      setInfo("Check your inbox: we sent you a link to verify your email.");
      return;
    }
    router.push("/dashboard");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="flex w-full max-w-sm flex-col gap-4">
      <h1 className="text-2xl font-semibold">Create an account</h1>
      <input name="name" placeholder="Name" required className="input" />
      <input name="email" type="email" placeholder="Email" required className="input" />
      <input
        name="password"
        type="password"
        placeholder="Password (min 8 characters)"
        minLength={8}
        required
        className="input"
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      {info && <p className="text-sm text-green-600">{info}</p>}
      <button disabled={pending} className="btn-primary">
        {pending ? "Creating..." : "Sign up"}
      </button>
      <div className="text-center text-xs text-zinc-500">or</div>
      <GoogleButton />
      <p className="text-sm text-zinc-500">
        Already have an account?{" "}
        <Link href="/sign-in" className="underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
