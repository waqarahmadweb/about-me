import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types";

interface TestimonialCardProps {
  testimonial: Testimonial;
  className?: string;
}

export const TestimonialCard = ({
  testimonial,
  className,
}: TestimonialCardProps) => {
  return (
    <div
      className={cn(
        "border-border bg-surface-1 flex flex-col rounded-lg border p-6",
        className,
      )}
    >
      {/* Quote icon */}
      <svg
        className="mb-4 h-8 w-8 text-teal-500/30"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609L9.978 5.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
      </svg>

      {/* Quote */}
      <blockquote className="text-text-secondary flex-1 text-sm leading-relaxed">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      {/* Author */}
      <div className="border-border mt-4 flex items-center gap-3 border-t pt-4">
        {/* Avatar placeholder */}
        <div className="bg-surface-3 flex h-9 w-9 items-center justify-center rounded-full font-mono text-xs font-bold text-teal-400">
          {testimonial.author.charAt(0)}
        </div>
        <div>
          <p className="text-text-primary text-sm font-medium">
            {testimonial.author}
          </p>
          <p className="text-text-muted text-xs">via {testimonial.platform}</p>
        </div>
      </div>
    </div>
  );
};
