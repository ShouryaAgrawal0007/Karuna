import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GhostButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

export default function GhostButton({ children, onClick, disabled = false }: GhostButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      disabled={disabled}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.15 }}
      className={`
        w-full py-4 px-6 rounded-card font-body font-semibold text-base
        border-2 border-primary-teal transition-colors duration-200
        ${
          disabled
            ? 'border-text-muted text-text-muted cursor-not-allowed'
            : 'text-primary-teal hover:bg-light-teal cursor-pointer'
        }
      `}
    >
      {children}
    </motion.button>
  );
}
