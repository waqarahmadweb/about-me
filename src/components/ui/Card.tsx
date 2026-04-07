import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  hover?: boolean;
}

export const Card = ({
  children,
  className,
  as: Component = "div",
  hover = true,
}: CardProps) => {
  return (
    <Component
      className={cn(
        "border-border bg-surface-1 rounded-lg border p-6",
        hover &&
          "hover:border-border/80 hover:bg-surface-2 transition-all duration-300 hover:shadow-lg hover:shadow-black/20",
        className,
      )}
    >
      {children}
    </Component>
  );
};
