interface StepProgressBarProps {
  currentStep: number;
  totalSteps?: number;
  className?: string;
}

function StepProgressBar({
  currentStep,
  totalSteps = 3,
  className = "",
}: StepProgressBarProps) {
  return (
    <div
      role="progressbar"
      aria-valuenow={currentStep}
      aria-valuemin={1}
      aria-valuemax={totalSteps}
      aria-label={`Step ${currentStep} of ${totalSteps}`}
      className={`flex gap-2 ${className}`.trim()}
    >
      {Array.from({ length: totalSteps }, (_, index) => {
        const stepNumber = index + 1;
        const isCompletedOrCurrent = stepNumber <= currentStep;

        return (
          <div
            key={stepNumber}
            aria-hidden="true"
            className={`h-2.5 flex-1 rounded-full transition-colors ${
              isCompletedOrCurrent
                ? "bg-(--color-icon) shadow-(--color-shadow)"
                : "bg-(--color-bg-muted)"
            }`}
          />
        );
      })}
    </div>
  );
}

export default StepProgressBar;