import { createMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { ResumeTimeline } from "@/components/sections/resume/ResumeTimeline";
import { SkillsGrid } from "@/components/sections/about/SkillsGrid";
import { DownloadResume } from "@/components/sections/resume/DownloadResume";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import { skills, skillCategories } from "@/data/skills";

export const metadata = createMetadata({
  title: "Resume | Waqar Ahmad",
  description:
    "Resume of Waqar Ahmad, WordPress engineer, full-stack developer and AI specialist with 6+ years of experience.",
  path: "/resume",
});

export default function ResumePage() {
  return (
    <>
      {/* Experience */}
      <section className="pt-32 pb-20 sm:pt-40 sm:pb-28">
        <Container>
          <AnimateOnScroll>
            <SectionHeading
              title="Resume"
              subtitle="6+ years building, fixing and improving websites and web applications."
            />
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <ResumeTimeline experience={experience} />
          </AnimateOnScroll>
        </Container>
      </section>

      {/* Skills */}
      <section className="border-border bg-surface-1/50 border-t py-20 sm:py-28">
        <Container>
          <AnimateOnScroll>
            <SectionHeading
              title="Technical Skills"
              subtitle="What I work with."
            />
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <SkillsGrid skills={skills} categories={skillCategories} />
          </AnimateOnScroll>
        </Container>
      </section>

      {/* Education */}
      <section className="border-border border-t py-20 sm:py-28">
        <Container>
          <AnimateOnScroll>
            <SectionHeading title="Education" />
          </AnimateOnScroll>

          <AnimateOnScroll delay={100}>
            <div className="mx-auto max-w-3xl space-y-8">
              {education.map((edu) => (
                <div
                  key={edu.institution}
                  className="border-border bg-surface-1 rounded-lg border p-6"
                >
                  <h3 className="text-text-primary text-base font-semibold">
                    {edu.degree}
                  </h3>
                  <p className="text-text-secondary text-sm">
                    {edu.institution} · {edu.location}
                  </p>
                  <p className="text-text-muted mt-0.5 font-mono text-xs">
                    {edu.period}
                  </p>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </Container>
      </section>

      {/* Download */}
      <section className="border-border border-t py-20 sm:py-28">
        <Container>
          <AnimateOnScroll>
            <div className="mx-auto max-w-2xl">
              <DownloadResume />
            </div>
          </AnimateOnScroll>
        </Container>
      </section>
    </>
  );
}
