import { notFound } from "next/navigation";
import { projects, getProjectById } from "@/lib/projects";
import { site } from "@/lib/site";
import ProjectDetailView from "@/components/ProjectDetailView";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectById(slug);
  if (!project) {
    return {
      title: `Project Not Found | ${site.companyName}`,
    };
  }

  return {
    title: `${project.name} | ${site.companyName} • ${project.city}`,
    description: `${project.shortDescription} Located at ${project.location}. ${project.bhkOptions}. ${project.reraNumber}.`,
    openGraph: {
      title: `${project.name} | ${site.companyName}`,
      description: project.shortDescription,
      images: [project.images[0]],
    },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectById(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.id === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return <ProjectDetailView project={project} nextProject={nextProject} />;
}
