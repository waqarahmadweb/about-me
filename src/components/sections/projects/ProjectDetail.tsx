import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Project } from "@/types";

interface ProjectDetailProps {
  project: Project;
}

export const ProjectDetail = ({ project }: ProjectDetailProps) => {
  return (
    <div className="mx-auto max-w-3xl">
      {/* Header */}
      <div className="mb-10">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          {project.featured && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/20 bg-amber-500/5 px-2.5 py-0.5 text-xs text-amber-400">
              <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292z" />
              </svg>
              Featured
            </span>
          )}
          {project.client && (
            <span className="text-text-muted text-sm">
              Client: {project.client}
            </span>
          )}
          <span className="text-text-muted text-sm">·</span>
          <span className="text-text-muted font-mono text-sm">
            {project.duration}
          </span>
        </div>

        <h1 className="text-text-primary text-3xl font-bold tracking-tight sm:text-4xl">
          {project.title}
        </h1>
        <p className="text-text-secondary mt-3 text-lg">{project.tagline}</p>

        {/* Tech stack */}
        <div className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>

        {/* Links */}
        {project.url && (
          <div className="mt-6">
            <Button href={project.url} variant="secondary" size="sm" external>
              Visit Live Site
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
            </Button>
          </div>
        )}
      </div>

      {/* Case Study Sections */}
      <div className="space-y-10">
        <CaseSection title="The Problem" content={project.problem} />
        <CaseSection title="The Solution" content={project.solution} />
        <CaseSection title="The Result" content={project.result} />
      </div>

      {/* Full description */}
      <div className="border-border mt-10 border-t pt-10">
        <h2 className="text-text-primary mb-3 text-xl font-semibold">
          Overview
        </h2>
        <p className="text-text-secondary leading-relaxed">
          {project.description}
        </p>
      </div>

      {/* Back link */}
      <div className="mt-12">
        <Button href="/projects" variant="ghost">
          <svg
            className="h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"
            />
          </svg>
          All Projects
        </Button>
      </div>
    </div>
  );
};

const CaseSection = ({
  title,
  content,
}: {
  title: string;
  content: string;
}) => (
  <div className="border-border bg-surface-1 rounded-lg border p-6">
    <h2 className="mb-2 text-sm font-semibold tracking-wider text-teal-400 uppercase">
      {title}
    </h2>
    <p className="text-text-secondary leading-relaxed">{content}</p>
  </div>
);
