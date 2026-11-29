import type { Metadata } from "next";

export const metadata: Metadata = { title: "Sign In", description: "Sign in to manage Emiliano Rivero’s portfolio.", robots: { index: false, follow: false } };

import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <h1 className="mb-6 text-3xl font-bold">
          Sign In
        </h1>

        <LoginForm />
      </div>
    </main>
  );
}