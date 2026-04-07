import { notFound } from "next/navigation";
import { createMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { ProjectDetail } from "@/components/sections/projects/ProjectDetail";
import { projects, getProjectBySlug } from "@/data/projects";

export const generateStaticParams = () =>
  projects.map((p) => ({ slug: p.slug }));

export const generateMetadata = ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) =>
  params.then(({ slug }) => {
    const project = getProjectBySlug(slug);
    if (!project) return {};
    return createMetadata({
      title: `${project.title} | Waqar Ahmad`,
      description: project.tagline,
      path: `/projects/${slug}`,
    });
  });

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <section className="pt-32 pb-20 sm:pt-40 sm:pb-28">
      <Container>
        <ProjectDetail project={project} />
      </Container>
    </section>
  );
}
