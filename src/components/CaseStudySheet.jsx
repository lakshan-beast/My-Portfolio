import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiArrowUpRight, FiGithub, FiCheckCircle } from "react-icons/fi";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export default function CaseStudySheet({ project, onClose, onHireSimilar }) {
  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            className="relative z-10 w-full max-w-2xl bg-paper border-l border-ink h-full overflow-y-auto flex flex-col justify-between">
            <div>
              {/* Sticky Top Bar */}
              <div className="sticky top-0 z-20 bg-paper/95 backdrop-blur-md border-b border-hairline px-6 sm:px-8 py-5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] tracking-[0.22em] uppercase text-neutral-400 block">
                    ENGINEERING CASE STUDY // {project.id}
                  </span>
                  <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-tight">
                    {project.title}
                  </h3>
                </div>
                <button
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 border border-ink px-3.5 py-1.5 text-[10px] tracking-[0.2em] uppercase hover:bg-ink hover:text-paper transition">
                  CLOSE <FiX />
                </button>
              </div>

              <div className="p-6 sm:p-8 space-y-8">
                {/* Preview Plate */}
                {project.image && (
                  <div className="border border-ink bg-mist overflow-hidden aspect-[16/9]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-top grayscale contrast-125"
                    />
                  </div>
                )}

                {/* Metadata Strip */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 border-y border-hairline py-4 text-xs">
                  <div>
                    <span className="text-[9px] tracking-[0.2em] uppercase text-neutral-400 block mb-1">
                      YEAR
                    </span>
                    <span className="font-semibold">{project.year}</span>
                  </div>
                  <div>
                    <span className="text-[9px] tracking-[0.2em] uppercase text-neutral-400 block mb-1">
                      CATEGORY
                    </span>
                    <span className="font-semibold">{project.group}</span>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <span className="text-[9px] tracking-[0.2em] uppercase text-neutral-400 block mb-1">
                      TECH STACK
                    </span>
                    <span className="font-medium text-neutral-700">
                      {project.stack}
                    </span>
                  </div>
                </div>

                {/* 01 // Problem */}
                <div className="space-y-2">
                  <h4 className="text-[10px] tracking-[0.22em] uppercase text-neutral-400 font-semibold">
                    01 // THE PROBLEM
                  </h4>
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    {project.caseStudy.problem}
                  </p>
                </div>

                {/* 02 // Technical Architecture */}
                <div className="space-y-2">
                  <h4 className="text-[10px] tracking-[0.22em] uppercase text-neutral-400 font-semibold">
                    02 // TECHNICAL ARCHITECTURE
                  </h4>
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    {project.caseStudy.architecture}
                  </p>
                </div>

                {/* 03 // Key Engineering Challenge */}
                <div className="border border-ink bg-mist p-5 space-y-2">
                  <h4 className="text-[10px] tracking-[0.22em] uppercase text-ink font-bold">
                    03 // KEY ENGINEERING CHALLENGE & SOLUTION
                  </h4>
                  <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    {project.caseStudy.challenge}
                  </p>
                </div>

                {/* 04 // Lighthouse Performance Score */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-[10px] tracking-[0.22em] uppercase text-neutral-400 font-semibold">
                      04 // LIGHTHOUSE AUDIT METRICS
                    </h4>
                    <span className="inline-flex items-center gap-1 text-[10px] tracking-[0.16em] uppercase text-ink font-medium">
                      <FiCheckCircle /> VERIFIED BUILD
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-3">
                    {[
                      {
                        label: "PERF",
                        score: project.caseStudy.lighthouse.performance,
                      },
                      {
                        label: "A11Y",
                        score: project.caseStudy.lighthouse.accessibility,
                      },
                      {
                        label: "BEST",
                        score: project.caseStudy.lighthouse.bestPractices,
                      },
                      { label: "SEO", score: project.caseStudy.lighthouse.seo },
                    ].map((metric) => (
                      <div
                        key={metric.label}
                        className="border border-hairline p-3 text-center bg-paper">
                        <div className="font-display font-bold text-2xl sm:text-3xl text-ink">
                          {metric.score}
                        </div>
                        <div className="text-[9px] tracking-[0.2em] uppercase text-neutral-400 mt-1">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Footer Actions */}
            <div className="sticky bottom-0 bg-charcoal text-paper px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 text-[11px] tracking-[0.18em] uppercase">
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline">
                  LIVE PREVIEW <FiArrowUpRight />
                </a>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/70 hover:text-white">
                  <FiGithub /> SOURCE
                </a>
              </div>

              <button
                onClick={() => onHireSimilar(project.title)}
                className="bg-paper text-ink px-4 py-2 text-[10px] font-bold tracking-[0.2em] uppercase hover:bg-neutral-200 transition">
                BUILD SOMETHING SIMILAR →
              </button>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
