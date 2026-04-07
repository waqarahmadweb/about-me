import { Badge } from "@/components/ui/Badge";
import type { Experience } from "@/types";

interface ResumeTimelineProps {
  experience: Experience[];
}

export const ResumeTimeline = ({ experience }: ResumeTimelineProps) => {
  return (
    <div className="relative space-y-8">
      {/* Vertical line */}
      <div className="bg-border absolute top-2 bottom-2 left-4 w-px" />

      {experience.map((exp) => (
        <div key={`${exp.company}-${exp.period}`} className="relative pl-12">
          {/* Dot */}
          <div className="bg-surface-0 absolute top-2 left-4 h-2.5 w-2.5 -translate-x-1/2 rounded-full border-2 border-teal-500" />

          {/* Header */}
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h3 className="text-text-primary text-base font-semibold">
              {exp.role}
            </h3>
            {exp.current && (
              <span className="rounded-full bg-teal-500/10 px-2 py-0.5 text-[10px] font-medium text-teal-400">
                Current
              </span>
            )}
          </div>
          <p className="text-text-secondary text-sm">
            {exp.company} · {exp.location}
          </p>
          <p className="text-text-muted mt-0.5 font-mono text-xs">
            {exp.period} · {exp.type}
          </p>

          {/* Responsibilities */}
          <ul className="mt-3 space-y-1">
            {exp.responsibilities.map((item) => (
              <li
                key={item}
                className="text-text-muted text-sm leading-relaxed before:mr-2 before:text-teal-500/50 before:content-['—']"
              >
                {item}
              </li>
            ))}
          </ul>

          {/* Achievements */}
          {exp.achievements.length > 0 && (
            <ul className="mt-2 space-y-1">
              {exp.achievements.map((item) => (
                <li
                  key={item}
                  className="text-text-secondary text-sm leading-relaxed before:mr-2 before:text-amber-500/70 before:content-['★']"
                >
                  {item}
                </li>
              ))}
            </ul>
          )}

          {/* Technologies */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {exp.technologies.map((tech) => (
              <Badge key={tech} className="text-[10px]">
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
