"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ProjectGrid } from "@/components/sections/projects/ProjectGrid";
import type { Project, ProjectTag } from "@/types";

interface ProjectFilterProps {
  projects: Project[];
}

const filterTags: { label: string; value: ProjectTag | "all" }[] = [
  { label: "All", value: "all" },
  { label: "Featured", value: "featured" },
  { label: "Full-Stack", value: "fullstack" },
  { label: "WordPress", value: "wordpress" },
  { label: "E-Commerce", value: "ecommerce" },
  { label: "AI", value: "ai" },
  { label: "Automation", value: "automation" },
];

export const ProjectFilter = ({ projects }: ProjectFilterProps) => {
  const [active, setActive] = useState<ProjectTag | "all">("all");

  const filtered =
    active === "all"
      ? projects
      : projects.filter((p) => p.tags.includes(active));

  return (
    <div>
      {/* Filter bar */}
      <div className="mb-8 flex flex-wrap gap-2">
        {filterTags.map((tag) => (
          <button
            key={tag.value}
            onClick={() => setActive(tag.value)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
              active === tag.value
                ? "border-teal-500 bg-teal-500/10 text-teal-400"
                : "border-border bg-surface-2 text-text-secondary hover:border-border/80 hover:text-text-primary",
            )}
          >
            {tag.label}
          </button>
        ))}
      </div>

      {/* Results */}
      <ProjectGrid projects={filtered} />

      {filtered.length === 0 && (
        <p className="text-text-muted py-12 text-center">
          No projects match this filter.
        </p>
      )}
    </div>
  );
};
