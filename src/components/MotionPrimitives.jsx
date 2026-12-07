import { motion, AnimatePresence } from "framer-motion";
import { FiCheck } from "react-icons/fi";

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

export function EditorialReveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
      className={className}>
      {children}
    </motion.div>
  );
}

export function HairlineRule({ className = "" }) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: "left" }}
      className={`h-[1px] w-full bg-hairline ${className}`}
    />
  );
}

export function ToastBanner({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          className="fixed bottom-6 right-6 z-50 bg-charcoal text-paper border border-white/20 px-4 py-3 shadow-2xl flex items-center gap-2.5 text-[10px] tracking-[0.2em] uppercase">
          <FiCheck className="text-sm shrink-0" />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
