import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/site-metadata";

export const metadata: Metadata = createPageMetadata("Contact", "Connect with Emiliano Rivero about software development projects, collaboration, and opportunities.", "/contact");

export default function ContactPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16">
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
        Contact
      </p>

      <h1 className="mb-6 text-4xl font-bold text-white">
        Let&apos;s build something together
      </h1>

      <p className="max-w-2xl text-lg leading-8 text-slate-300">
        I am available to connect, collaborate, and discuss software
        development projects and opportunities.
      </p>
    </main>
  );
}