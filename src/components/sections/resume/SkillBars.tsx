import { cn } from "@/lib/utils";
import type { Skill, SkillCategory } from "@/types";

interface SkillBarsProps {
  skills: Skill[];
  categories: Record<SkillCategory, { label: string; description: string }>;
}

export const SkillBars = ({ skills, categories }: SkillBarsProps) => {
  const grouped = (Object.keys(categories) as SkillCategory[]).map((cat) => ({
    key: cat,
    label: categories[cat].label,
    skills: skills.filter((s) => s.category === cat),
  }));

  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {grouped.map((group) => (
        <div key={group.key}>
          <h3 className="text-text-primary mb-3 text-sm font-semibold">
            {group.label}
          </h3>
          <div className="space-y-2.5">
            {group.skills.map((skill) => (
              <div key={skill.name}>
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-text-secondary font-mono text-xs">
                    {skill.name}
                  </span>
                  <span className="text-text-muted font-mono text-xs">
                    {skill.proficiency}/5
                  </span>
                </div>
                <div className="bg-surface-3 h-1.5 overflow-hidden rounded-full">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-500",
                      skill.proficiency >= 5
                        ? "bg-teal-400"
                        : skill.proficiency >= 4
                          ? "bg-teal-500"
                          : "bg-teal-600",
                    )}
                    style={{ width: `${(skill.proficiency / 5) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
