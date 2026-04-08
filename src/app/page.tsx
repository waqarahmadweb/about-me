import { JsonLd } from "@/components/layout/JsonLd";
import { Hero } from "@/components/sections/hero/Hero";
import { StatsBar } from "@/components/sections/stats/StatsBar";
import { ServiceCard } from "@/components/sections/services/ServiceCard";
import { ProjectGrid } from "@/components/sections/projects/ProjectGrid";
import { TestimonialCarousel } from "@/components/sections/testimonials/TestimonialCarousel";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { services } from "@/data/services";
import { featuredProjects } from "@/data/projects";
import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/data/site-config";

export default function Home() {
  return (
    <>
      <JsonLd type="reviews" />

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
              subtitle="End-to-end engineering across the full stack — from architecture to deployment."
            />
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.slice(0, 6).map((service) => (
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
              subtitle="Selected projects that showcase real-world problem solving."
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

      {/* Testimonials */}
      <section className="py-20 sm:py-28">
        <Container>
          <AnimateOnScroll>
            <SectionHeading
              title="Client Feedback"
              subtitle="What people say after working with me."
            />
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <div className="mx-auto max-w-2xl">
              <TestimonialCarousel testimonials={testimonials} />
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
                Have a project in mind? I&apos;m available for freelance work
                and long-term technical partnerships.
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
