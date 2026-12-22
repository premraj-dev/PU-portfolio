import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="btn btn-ghost h-11 w-11 min-h-11 p-0"
      aria-label="Dark theme"
      aria-pressed={theme === 'dark'}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={shouldReduceMotion ? false : { opacity: 0, rotate: -45 }}
          animate={{ opacity: 1, rotate: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, rotate: 45 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.15 }}
          className="flex items-center justify-center"
          aria-hidden="true"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
