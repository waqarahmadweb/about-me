import { Badge } from "@/components/ui/Badge";
import type { Skill, SkillCategory } from "@/types";

interface SkillsGridProps {
  skills: Skill[];
  categories: Record<SkillCategory, { label: string; description: string }>;
}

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

          <div className="mt-4 flex flex-wrap gap-1.5">
            {group.skills.map((skill) => (
              <Badge key={skill.name} className="text-[10px]">
                {skill.name}
              </Badge>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
