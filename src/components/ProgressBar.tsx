import { motion } from 'framer-motion';

interface ProgressBarProps {
  currentStep: number;
  totalSteps?: number;
}

export default function ProgressBar({ currentStep, totalSteps = 6 }: ProgressBarProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="w-full">
      <p className="text-sm font-medium text-text-secondary mb-2 font-body">
        Step {currentStep} of {totalSteps}
      </p>
      <div className="h-2 w-full rounded-full bg-light-teal overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-primary-teal"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
        />
      </div>
    </div>
  );
}
