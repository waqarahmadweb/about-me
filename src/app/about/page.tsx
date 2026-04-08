import { createMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Timeline } from "@/components/sections/about/Timeline";
import { SkillsGrid } from "@/components/sections/about/SkillsGrid";
import { PhilosophyCards } from "@/components/sections/about/PhilosophyCards";
import { profile } from "@/data/profile";
import { experience } from "@/data/experience";
import { skills, skillCategories } from "@/data/skills";

export const metadata = createMetadata({
  title: "About | Waqar Ahmad",
  description:
    "Learn about Waqar Ahmad — a Senior Full-Stack Developer & WordPress Solutions Architect with 5+ years of experience building and scaling production platforms.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      {/* Bio */}
      <section className="pt-32 pb-20 sm:pt-40 sm:pb-28">
        <Container>
          <AnimateOnScroll>
            <SectionHeading title="About Me" subtitle={profile.tagline} />
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <div className="mx-auto max-w-3xl space-y-4">
              {profile.bio.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-text-secondary text-base leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </AnimateOnScroll>
        </Container>
      </section>

      {/* Experience Timeline */}
      <section className="border-border border-t py-20 sm:py-28">
        <Container>
          <AnimateOnScroll>
            <SectionHeading
              title="Experience"
              subtitle="Where I've worked and what I've built."
            />
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <Timeline experience={experience} />
          </AnimateOnScroll>
        </Container>
      </section>

      {/* Skills */}
      <section className="border-border bg-surface-1/50 border-t py-20 sm:py-28">
        <Container>
          <AnimateOnScroll>
            <SectionHeading
              title="Technical Skills"
              subtitle="Technologies I work with across the full stack."
            />
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <SkillsGrid skills={skills} categories={skillCategories} />
          </AnimateOnScroll>
        </Container>
      </section>

      {/* Philosophy & Interests */}
      <section className="border-border border-t py-20 sm:py-28">
        <Container>
          <AnimateOnScroll>
            <SectionHeading
              title="Philosophy & Interests"
              subtitle="How I think and what drives me."
            />
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <div className="mx-auto max-w-3xl">
              <PhilosophyCards />
            </div>
          </AnimateOnScroll>
        </Container>
      </section>
    </>
  );
}
