
"use client";

import { useActionState } from "react";
import { authenticate } from "@/app/lib/actions";

export function LoginForm() {
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined
  );

  return (
    <form action={formAction} className="space-y-5">
      <div>
        <label
          htmlFor="email"
          className="mb-2 block font-medium"
        >
          Email
        </label>

        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="w-full rounded-lg border border-gray-400 bg-slate-800 px-4 py-3 text-white placeholder:text-slate-400"
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-2 block font-medium"
        >
          Password
        </label>

        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={6}
          className="w-full rounded-lg border border-gray-400 bg-slate-800 px-4 py-3 text-white placeholder:text-slate-400"
        />
      </div>

      {errorMessage && (
        <p role="alert" className="text-red-500">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? "Signing in..." : "Sign In"}
      </button>
    </form>
  );
}
