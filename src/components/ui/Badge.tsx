import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export const Badge = ({ children, className }: BadgeProps) => {
  return (
    <span
      className={cn(
        "border-border bg-surface-2 text-text-secondary inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-xs transition-colors hover:border-teal-500/40 hover:text-teal-400",
        className,
      )}
    >
      {children}
    </span>
  );
};
