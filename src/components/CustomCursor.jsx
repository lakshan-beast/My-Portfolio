import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor({ label }) {
  const [isVisible, setIsVisible] = useState(false);
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 28, stiffness: 380, mass: 0.4 };
  const x = useSpring(cursorX, springConfig);
  const y = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Only enable on fine-pointer (desktop mouse) devices
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const hideCursor = () => setIsVisible(false);

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", hideCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", hideCursor);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div
      style={{
        translateX: x,
        translateY: y,
      }}
      className="fixed top-0 left-0 z-50 pointer-events-none hidden lg:flex items-center justify-center -translate-x-1/2 -translate-y-1/2">
      <motion.div
        animate={{
          width: label ? "auto" : 10,
          height: label ? 32 : 10,
          paddingLeft: label ? 14 : 0,
          paddingRight: label ? 14 : 0,
        }}
        transition={{ duration: 0.2 }}
        className={`flex items-center justify-center rounded-full transition-colors ${
          label
            ? "bg-ink text-paper border border-white/25 shadow-xl"
            : "bg-ink/80 mix-blend-difference"
        }`}>
        {label && (
          <span className="text-[10px] font-semibold tracking-[0.2em] uppercase whitespace-nowrap">
            {label}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}
