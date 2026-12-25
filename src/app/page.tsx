import { Hero } from "@/components/sections/hero/Hero";
import { StatsBar } from "@/components/sections/stats/StatsBar";
import { ServiceCard } from "@/components/sections/services/ServiceCard";
import { ProjectGrid } from "@/components/sections/projects/ProjectGrid";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { services } from "@/data/services";
import { featuredProjects } from "@/data/projects";
import { siteConfig } from "@/data/site-config";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Stats */}
      <StatsBar />

      {/* Services Preview */}
      <section className="py-20 sm:py-28">
        <Container>
          <AnimateOnScroll>
            <SectionHeading
              title="What I Do"
              subtitle="WordPress, full-stack and AI work, from the first fix to long-term care."
            />
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll delay={200}>
            <div className="mt-10 text-center">
              <Button href="/services" variant="secondary">
                View All Services
              </Button>
            </div>
          </AnimateOnScroll>
        </Container>
      </section>

      {/* Featured Projects */}
      <section className="border-border bg-surface-1/50 border-t py-20 sm:py-28">
        <Container>
          <AnimateOnScroll>
            <SectionHeading
              title="Featured Work"
              subtitle="A few projects that show how I work."
            />
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <ProjectGrid projects={featuredProjects} />
          </AnimateOnScroll>
          <AnimateOnScroll delay={200}>
            <div className="mt-10 text-center">
              <Button href="/projects" variant="secondary">
                View All Projects
              </Button>
            </div>
          </AnimateOnScroll>
        </Container>
      </section>

      {/* CTA */}
      <section className="border-border border-t py-20 sm:py-28">
        <Container>
          <AnimateOnScroll>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-text-primary text-3xl font-bold tracking-tight sm:text-4xl">
                Let&apos;s Build Something Together
              </h2>
              <p className="text-text-secondary mt-4 text-lg">
                Have a project in mind? I&apos;m open to long-term clients, per
                project, by the hour or monthly.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button href="/contact" size="lg">
                  Get in Touch
                </Button>
                <Button
                  href={siteConfig.links.cal}
                  variant="secondary"
                  size="lg"
                  external
                >
                  Book a Call
                </Button>
              </div>
            </div>
          </AnimateOnScroll>
        </Container>
      </section>
    </>
  );
}
