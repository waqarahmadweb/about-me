import { cn } from "@/lib/utils";

interface EngagementModel {
  id: string;
  title: string;
  description: string;
  ideal: string;
  minimum: string;
}

interface EngagementModelsProps {
  models: EngagementModel[];
}

export const EngagementModels = ({ models }: EngagementModelsProps) => {
  return (
    <div className="grid gap-6 sm:grid-cols-3">
      {models.map((model, i) => (
        <div
          key={model.id}
          className={cn(
            "rounded-lg border p-6",
            i === 0
              ? "border-teal-500/30 bg-teal-500/5"
              : "border-border bg-surface-1",
          )}
        >
          <h3 className="text-text-primary text-base font-semibold">
            {model.title}
          </h3>
          <p className="text-text-muted mt-2 text-sm leading-relaxed">
            {model.description}
          </p>

          <div className="border-border mt-4 border-t pt-4">
            <div className="text-text-muted text-xs">Ideal for</div>
            <div className="text-text-secondary mt-0.5 text-sm">
              {model.ideal}
            </div>
          </div>

          <div className="mt-3">
            <div className="text-text-muted text-xs">Starting at</div>
            <div className="mt-0.5 font-mono text-sm font-semibold text-teal-400">
              {model.minimum}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
