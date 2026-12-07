import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus } from "react-icons/fi";
import { FLAGSHIP_ACCORDION } from "../data/portfolioData";
import { EditorialReveal, EDITORIAL_EASE } from "./MotionPrimitives";

export default function FlagshipSystems() {
  const [openId, setOpenId] = useState(FLAGSHIP_ACCORDION[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="featured"
      className="max-w-[1360px] mx-auto px-6 md:px-12 py-16 md:py-24 border-b border-hairline">
      <div className="max-w-4xl mx-auto">
        <EditorialReveal className="flex items-baseline justify-between mb-8">
          <h2 className="font-display font-bold text-2xl md:text-4xl tracking-[-0.03em] uppercase">
            FLAGSHIP SYSTEMS
          </h2>
          <span className="text-[10px] tracking-[0.2em] uppercase text-neutral-400">
            ARCHITECTURE SPECS
          </span>
        </EditorialReveal>

        <div className="border-t border-ink divide-y divide-hairline">
          {FLAGSHIP_ACCORDION.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-5">
                <button
                  onClick={() => toggleItem(item.id)}
                  className="w-full flex items-center justify-between text-left py-1 group gap-4">
                  <span className="font-display font-bold text-sm sm:text-base tracking-[0.06em] uppercase group-hover:opacity-60 transition">
                    {item.title}
                  </span>
                  <span className="text-lg shrink-0">
                    {isOpen ? <FiMinus /> : <FiPlus />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="overflow-hidden">
                      <div className="pt-5 pb-2 grid md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-5 bg-charcoal text-paper p-5 aspect-[16/10] flex flex-col justify-between border border-ink">
                          <div className="flex justify-between text-[9px] tracking-[0.2em] text-white/50 uppercase">
                            <span>{item.badge}</span>
                            <span>2026</span>
                          </div>
                          <div className="my-auto py-2">
                            <div className="font-display text-lg sm:text-xl font-bold tracking-tight uppercase">
                              {item.metric}
                            </div>
                            <div className="text-[10px] text-white/60 mt-1">
                              {item.codeHeader}
                            </div>
                          </div>
                          <div className="text-[9px] tracking-[0.18em] uppercase text-white/80">
                            VERIFIED PRODUCTION BUILD
                          </div>
                        </div>

                        <div className="md:col-span-7 text-xs sm:text-sm text-neutral-600 leading-relaxed space-y-3">
                          <p>{item.description}</p>
                          <p className="text-[11px] tracking-[0.14em] uppercase text-ink font-semibold">
                            STACK: {item.stack}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
