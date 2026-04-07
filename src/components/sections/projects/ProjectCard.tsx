import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export const ProjectCard = ({ project, className }: ProjectCardProps) => {
  return (
    <a
      href={`/projects/${project.slug}`}
      className={cn(
        "group border-border bg-surface-1 hover:border-border/80 hover:bg-surface-2 flex flex-col rounded-lg border p-6 transition-all duration-300 hover:shadow-lg hover:shadow-black/20",
        className,
      )}
    >
      {/* Featured indicator */}
      {project.featured && (
        <div className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/5 px-2.5 py-0.5 text-xs text-amber-400">
          <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292z" />
          </svg>
          Featured
        </div>
      )}

      {/* Title & tagline */}
      <h3 className="text-text-primary text-lg font-semibold transition-colors group-hover:text-teal-400">
        {project.title}
      </h3>
      <p className="text-text-secondary mt-2 line-clamp-2 text-sm leading-relaxed">
        {project.tagline}
      </p>

      {/* Tech stack */}
      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
        {project.techStack.slice(0, 4).map((tech) => (
          <Badge key={tech} className="text-[10px]">
            {tech}
          </Badge>
        ))}
        {project.techStack.length > 4 && (
          <span className="text-text-muted inline-flex items-center px-1 text-xs">
            +{project.techStack.length - 4}
          </span>
        )}
      </div>

      {/* Arrow indicator */}
      <div className="text-text-muted mt-4 flex items-center gap-1 text-sm transition-colors group-hover:text-teal-400">
        View case study
        <svg
          className="h-4 w-4 transition-transform group-hover:translate-x-1"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3"
          />
        </svg>
      </div>
    </a>
  );
};
