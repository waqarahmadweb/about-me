import { createMetadata } from "@/lib/metadata";
import { JsonLd } from "@/components/layout/JsonLd";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { ServiceCard } from "@/components/sections/services/ServiceCard";
import { WorkflowSteps } from "@/components/sections/services/WorkflowSteps";
import { EngagementModels } from "@/components/sections/services/EngagementModels";
import { services, workflowSteps, engagementModels } from "@/data/services";
import { siteConfig } from "@/data/site-config";

export const metadata = createMetadata({
  title: "Services | Waqar Ahmad",
  description:
    "Full-stack development, WordPress architecture, AI automation, and technical consulting. See how I can help your business.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd type="services" />

      {/* Services Grid */}
      <section className="pt-32 pb-20 sm:pt-40 sm:pb-28">
        <Container>
          <AnimateOnScroll>
            <SectionHeading
              title="Services"
              subtitle="End-to-end engineering — from architecture to deployment."
            />
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </AnimateOnScroll>
        </Container>
      </section>

      {/* Workflow */}
      <section className="border-border bg-surface-1/50 border-t py-20 sm:py-28">
        <Container>
          <AnimateOnScroll>
            <SectionHeading
              title="How I Work"
              subtitle="A structured process that eliminates surprises."
            />
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <WorkflowSteps steps={workflowSteps} />
          </AnimateOnScroll>
        </Container>
      </section>

      {/* Engagement Models */}
      <section className="border-border border-t py-20 sm:py-28">
        <Container>
          <AnimateOnScroll>
            <SectionHeading
              title="Engagement Models"
              subtitle="Choose the structure that fits your project."
            />
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <EngagementModels models={engagementModels} />
          </AnimateOnScroll>
        </Container>
      </section>

      {/* CTA */}
      <section className="border-border bg-surface-1/50 border-t py-20 sm:py-28">
        <Container>
          <AnimateOnScroll>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-text-primary text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to Start?
              </h2>
              <p className="text-text-secondary mt-4 text-lg">
                Let&apos;s discuss your project and find the right approach.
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
