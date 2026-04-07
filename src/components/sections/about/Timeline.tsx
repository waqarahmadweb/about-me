import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import type { Experience } from "@/types";

interface TimelineProps {
  experience: Experience[];
}

export const Timeline = ({ experience }: TimelineProps) => {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="bg-border absolute top-0 bottom-0 left-4 w-px sm:left-1/2" />

      <div className="space-y-12">
        {experience.map((exp, i) => (
          <div
            key={`${exp.company}-${exp.period}`}
            className={cn(
              "relative grid gap-6 sm:grid-cols-2 sm:gap-12",
              i % 2 === 0 ? "sm:text-right" : "",
            )}
          >
            {/* Dot */}
            <div className="bg-surface-0 absolute top-1 left-4 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-teal-500 sm:left-1/2" />

            {/* Content — alternating sides on desktop */}
            <div
              className={cn(
                "pl-10 sm:pl-0",
                i % 2 === 0
                  ? "sm:col-start-1 sm:pr-12"
                  : "sm:col-start-2 sm:pl-12 sm:text-left",
              )}
            >
              <div className="flex items-center gap-2 sm:justify-end">
                <span className="font-mono text-xs text-teal-400">
                  {exp.period}
                </span>
                {exp.current && (
                  <span className="rounded-full bg-teal-500/10 px-2 py-0.5 text-[10px] font-medium text-teal-400">
                    Current
                  </span>
                )}
              </div>
              <h3 className="text-text-primary mt-1 text-lg font-semibold">
                {exp.role}
              </h3>
              <p className="text-text-secondary text-sm">
                {exp.company} · {exp.location}
              </p>

              {/* Key achievements */}
              <ul
                className={cn(
                  "mt-3 space-y-1",
                  i % 2 === 0 ? "sm:ml-auto sm:text-right" : "",
                )}
              >
                {exp.achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="text-text-muted text-sm leading-relaxed"
                  >
                    {achievement}
                  </li>
                ))}
              </ul>

              {/* Tech badges */}
              <div
                className={cn(
                  "mt-3 flex flex-wrap gap-1.5",
                  i % 2 === 0 ? "sm:justify-end" : "",
                )}
              >
                {exp.technologies.slice(0, 5).map((tech) => (
                  <Badge key={tech} className="text-[10px]">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Empty spacer for the other side */}
            {i % 2 === 0 ? (
              <div className="hidden sm:block" />
            ) : (
              <div className="order-first hidden sm:block" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
