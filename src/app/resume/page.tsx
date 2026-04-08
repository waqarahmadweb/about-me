import { createMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { ResumeTimeline } from "@/components/sections/resume/ResumeTimeline";
import { SkillBars } from "@/components/sections/resume/SkillBars";
import { DownloadResume } from "@/components/sections/resume/DownloadResume";
import { experience } from "@/data/experience";
import { education, continuousLearning } from "@/data/education";
import { skills, skillCategories } from "@/data/skills";
import { Badge } from "@/components/ui/Badge";

export const metadata = createMetadata({
  title: "Resume | Waqar Ahmad",
  description:
    "Professional resume of Waqar Ahmad — Senior Full-Stack Developer & WordPress Solutions Architect with 5+ years of production experience.",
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
              subtitle="5+ years of production experience across the full stack."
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
              subtitle="Proficiency across 30+ technologies."
            />
          </AnimateOnScroll>
          <AnimateOnScroll delay={100}>
            <SkillBars skills={skills} categories={skillCategories} />
          </AnimateOnScroll>
        </Container>
      </section>

      {/* Education */}
      <section className="border-border border-t py-20 sm:py-28">
        <Container>
          <AnimateOnScroll>
            <SectionHeading
              title="Education"
              subtitle="Formal education and continuous learning."
            />
          </AnimateOnScroll>

          <AnimateOnScroll delay={100}>
            <div className="mx-auto max-w-3xl space-y-8">
              {/* Formal Education */}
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
                    {edu.gpa && ` · GPA: ${edu.gpa}`}
                  </p>
                  {edu.notes && (
                    <p className="text-text-muted mt-2 text-sm">{edu.notes}</p>
                  )}
                </div>
              ))}

              {/* Continuous Learning */}
              <div>
                <h3 className="text-text-muted mb-4 text-sm font-semibold tracking-wider uppercase">
                  Continuous Learning
                </h3>
                <div className="space-y-4">
                  {continuousLearning.map((item) => (
                    <div
                      key={item.title}
                      className="border-border bg-surface-1 rounded-lg border p-5"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-text-primary text-sm font-semibold">
                          {item.title}
                        </h4>
                        <span className="text-text-muted shrink-0 font-mono text-xs">
                          {item.period}
                        </span>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {item.topics.map((topic) => (
                          <Badge key={topic} className="text-[10px]">
                            {topic}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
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
