interface WorkflowStep {
  step: number;
  title: string;
  description: string;
}

interface WorkflowStepsProps {
  steps: WorkflowStep[];
}

export const WorkflowSteps = ({ steps }: WorkflowStepsProps) => {
  return (
    <div className="relative">
      {/* Connecting line */}
      <div className="bg-border absolute top-6 bottom-6 left-6 w-px sm:left-1/2" />

      <div className="space-y-8">
        {steps.map((step, i) => (
          <div
            key={step.step}
            className="relative grid items-center gap-4 sm:grid-cols-[1fr_auto_1fr] sm:gap-8"
          >
            {/* Left content (odd steps) or empty */}
            <div
              className={
                i % 2 === 0
                  ? "hidden pl-14 sm:block sm:pl-0 sm:text-right"
                  : "pl-14 sm:pl-0 sm:text-right sm:opacity-0"
              }
            >
              {i % 2 === 0 && <StepContent step={step} />}
            </div>

            {/* Step number circle */}
            <div className="border-border bg-surface-2 absolute left-0 flex h-12 w-12 items-center justify-center rounded-full border font-mono text-sm font-bold text-teal-400 sm:static">
              {String(step.step).padStart(2, "0")}
            </div>

            {/* Right content (even steps) or empty */}
            <div className={i % 2 === 1 ? "pl-14 sm:pl-0" : "pl-14 sm:hidden"}>
              {i % 2 === 1 ? (
                <StepContent step={step} />
              ) : (
                <div className="sm:hidden">
                  <StepContent step={step} />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const StepContent = ({ step }: { step: WorkflowStep }) => (
  <div>
    <h3 className="text-text-primary text-base font-semibold">{step.title}</h3>
    <p className="text-text-muted mt-1 text-sm leading-relaxed">
      {step.description}
    </p>
  </div>
);
