import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectById } from "@/lib/projects-db";
import { createPageMetadata } from "@/lib/site-metadata";

type Props = { params: Promise<{ id: string }> };

async function loadProject(params: Props["params"]) {
  const { id } = await params;
  const numberId = Number(id);
  if (!Number.isSafeInteger(numberId) || numberId <= 0) return null;
  return getProjectById(numberId);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await loadProject(params);
  if (!project) {
    return { title: "Project Not Found", description: "The requested project could not be found.", robots: { index: false, follow: false } };
  }
  return createPageMetadata(project.title, project.description, `/projects/${project.id}`);
}

export default async function ProjectDetailsPage({ params }: Props) {
  const project = await loadProject(params);
  if (!project) notFound();
  return (
    <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-16">
      <Link href="/projects" className="text-blue-400 hover:underline">← Back to Projects</Link>
      <h1 className="mt-8 text-4xl font-bold text-white">{project.title}</h1>
      <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">{project.description}</p>
      <p className="mt-6 text-slate-300"><strong>Category:</strong> {project.type === "school" ? "School" : "Open Source"}</p>
      <p className="mt-3 text-slate-300"><strong>Technologies:</strong> {project.technologies.join(", ")}</p>
      {project.link && <a className="mt-8 inline-block rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700" href={project.link} target="_blank" rel="noopener noreferrer">View Project</a>}
    </main>
  );
}
