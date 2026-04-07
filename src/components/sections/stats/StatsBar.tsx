import { Container } from "@/components/ui/Container";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { profile } from "@/data/profile";

export const StatsBar = () => {
  return (
    <section className="border-border bg-surface-1 border-y py-12">
      <Container>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-mono text-3xl font-bold text-teal-400 sm:text-4xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="text-text-secondary mt-2 text-sm">{stat.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
