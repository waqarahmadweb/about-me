import { createMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { ProjectFilter } from "@/components/sections/projects/ProjectFilter";
import { projects } from "@/data/projects";

export const metadata = createMetadata({
  title: "Projects | Waqar Ahmad",
  description:
    "Explore 18+ production projects — from custom booking platforms and AI-powered SaaS to WordPress plugin engineering and e-commerce solutions.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <section className="pt-32 pb-20 sm:pt-40 sm:pb-28">
      <Container>
        <AnimateOnScroll>
          <SectionHeading
            title="Projects"
            subtitle="Real-world problems, production-grade solutions."
          />
        </AnimateOnScroll>
        <AnimateOnScroll delay={100}>
          <ProjectFilter projects={projects} />
        </AnimateOnScroll>
      </Container>
    </section>
  );
}
