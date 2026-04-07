import { cn } from "@/lib/utils";
import type { Skill, SkillCategory } from "@/types";

interface SkillsGridProps {
  skills: Skill[];
  categories: Record<SkillCategory, { label: string; description: string }>;
}

const proficiencyLabel = (level: number) => {
  if (level >= 5) return "Expert";
  if (level >= 4) return "Advanced";
  if (level >= 3) return "Proficient";
  return "Familiar";
};

export const SkillsGrid = ({ skills, categories }: SkillsGridProps) => {
  const grouped = (Object.keys(categories) as SkillCategory[]).map((cat) => ({
    key: cat,
    ...categories[cat],
    skills: skills.filter((s) => s.category === cat),
  }));

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {grouped.map((group) => (
        <div
          key={group.key}
          className="border-border bg-surface-1 rounded-lg border p-5"
        >
          <h3 className="text-text-primary text-sm font-semibold">
            {group.label}
          </h3>
          <p className="text-text-muted mt-0.5 text-xs">{group.description}</p>

          <div className="mt-4 space-y-2.5">
            {group.skills.map((skill) => (
              <div key={skill.name} className="flex items-center gap-3">
                {/* Skill name */}
                <span className="text-text-secondary min-w-0 flex-1 truncate font-mono text-xs">
                  {skill.name}
                </span>

                {/* Proficiency dots */}
                <div
                  className="flex gap-1"
                  title={proficiencyLabel(skill.proficiency)}
                >
                  {Array.from({ length: 5 }, (_, i) => (
                    <div
                      key={i}
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        i < skill.proficiency ? "bg-teal-500" : "bg-surface-4",
                      )}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
