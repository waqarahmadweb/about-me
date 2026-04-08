"use client";

import { cn } from "@/lib/utils";
import { useInView } from "@/hooks/useInView";

interface AnimateOnScrollProps {
  children: React.ReactNode;
  className?: string;
  animation?: "fade-up" | "fade-in" | "slide-in-right";
  delay?: number;
}

export const AnimateOnScroll = ({
  children,
  className,
  animation = "fade-up",
  delay = 0,
}: AnimateOnScrollProps) => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const animationClass = {
    "fade-up": "animate-fade-up",
    "fade-in": "animate-fade-in",
    "slide-in-right": "animate-[slide-in-right_0.5s_ease_forwards]",
  }[animation];

  return (
    <div
      ref={ref}
      className={cn("opacity-0", isInView && animationClass, className)}
      style={
        isInView && delay > 0 ? { animationDelay: `${delay}ms` } : undefined
      }
    >
      {children}
    </div>
  );
};
