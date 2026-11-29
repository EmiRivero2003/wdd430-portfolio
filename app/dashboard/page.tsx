import type { Metadata } from "next";

export const metadata: Metadata = { title: "Dashboard", description: "Private portfolio administration dashboard.", robots: { index: false, follow: false } };


import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { SignOutButton } from "@/components/sign-out-button";

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-3xl font-bold">
        Portfolio Dashboard
      </h1>

      <p className="mt-4 mb-6">
        Welcome, {session.user.name || session.user.email}!
      </p>

      <SignOutButton />
    </main>
  );
}
