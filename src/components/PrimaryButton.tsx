import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface PrimaryButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

export default function PrimaryButton({ children, onClick, disabled = false }: PrimaryButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.15 }}
      className={`
        w-full py-4 px-6 rounded-card font-body font-semibold text-base text-white
        transition-colors duration-200
        ${
          disabled
            ? 'bg-text-muted cursor-not-allowed'
            : 'bg-primary-teal hover:bg-secondary-teal cursor-pointer'
        }
      `}
    >
      {children}
    </motion.button>
  );
}
