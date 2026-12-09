import { FiArrowUpRight, FiArrowRight } from "react-icons/fi";
import { SYNCXEL_OFFERINGS, OWNER_INFO } from "../data/portfolioData";
import { EditorialReveal } from "./MotionPrimitives";

export default function SyncxelStudio({ onOpenHire, onCursorChange }) {
  return (
    <section
      id="studio"
      className="max-w-[1360px] mx-auto px-6 md:px-12 py-16 md:py-24 border-b border-hairline">
      {/* Editorial Header */}
      <EditorialReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-ink">
        <div>
          <p className="text-[10px] tracking-[0.24em] uppercase text-neutral-400 mb-2">
            VENTURE & DESIGN PRACTICE
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-5xl md:text-6xl tracking-[-0.03em] uppercase">
            SYNCXEL STUDIO
          </h2>
        </div>

        <div className="max-w-md space-y-3">
          <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
            An independent frontend studio where developers access{" "}
            <strong className="text-ink font-semibold">free components</strong>,{" "}
            <strong className="text-ink font-semibold">
              commercial UI packs
            </strong>
            , and{" "}
            <strong className="text-ink font-semibold">
              website templates
            </strong>
            —or hire me directly for custom builds.
          </p>
          <a
            href={OWNER_INFO.syncxelUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] uppercase border-b border-ink pb-1 hover:opacity-60 transition">
            ENTER SYNCXEL STUDIO <FiArrowUpRight />
          </a>
        </div>
      </EditorialReveal>

      {/* 2-Column Split: Digital Assets vs. Hire Services */}
      <div className="grid lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-hairline border-b border-hairline">
        {/* Column 1: Digital Products & Component Store */}
        <div className="py-10 lg:pr-10 space-y-10">
          <div className="flex items-center justify-between">
            <span className="text-[10px] tracking-[0.24em] uppercase font-bold text-ink">
              01 // DIGITAL ASSETS & UI STORE
            </span>
            <span className="text-[10px] tracking-[0.18em] uppercase text-neutral-400">
              FREE + COMMERCIAL
            </span>
          </div>

          <div className="divide-y divide-hairline border-t border-hairline">
            {SYNCXEL_OFFERINGS.products.map((item) => (
              <div
                key={item.code}
                onMouseEnter={() => onCursorChange("OPEN STORE ↗")}
                onMouseLeave={() => onCursorChange("")}
                className="py-6 group flex flex-col justify-between gap-5 bg-neutral-400/5">
                <div className="flex items-center justify-between text-[9px] tracking-[0.2em] uppercase text-neutral-400 ">
                  <span>{item.code}</span>
                  <span className="border border-hairline px-2 py-0.5 text-ink font-medium">
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-tight group-hover:translate-x-1 transition-transform">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {item.desc}
                </p>
                <div className="pt-1">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-ink hover:opacity-60 transition">
                    {item.cta} <FiArrowUpRight />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Column 2: Hire Me / Custom Studio Engineering */}
        <div className="py-10 lg:pl-10 space-y-10">
          <div className="flex items-center justify-between">
            <span className="text-[10px] tracking-[0.24em] uppercase font-bold text-ink">
              02 // CLIENT COMMISSIONS & HIRE ME
            </span>
            <span className="text-[10px] tracking-[0.18em] uppercase text-ink font-semibold">
              OPEN FOR BOOKING
            </span>
          </div>

          <div className="divide-y divide-hairline border-t border-hairline">
            {SYNCXEL_OFFERINGS.services.map((srv) => (
              <div
                key={srv.code}
                onMouseEnter={() => onCursorChange("BOOK BUILD →")}
                onMouseLeave={() => onCursorChange("")}
                className="py-6 group flex flex-col justify-between gap-5 bg-neutral-400/5">
                <div className="flex items-center justify-between text-[9px] tracking-[0.2em] uppercase text-neutral-400">
                  <span>{srv.code}</span>
                  <span className="text-neutral-500">{srv.tag}</span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl uppercase tracking-tight group-hover:translate-x-1 transition-transform">
                  {srv.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {srv.desc}
                </p>
                <div className="pt-1">
                  <button
                    onClick={() => onOpenHire(srv.preset)}
                    className="inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.2em] uppercase underline underline-offset-4 text-ink hover:opacity-60 transition">
                    BOOK THIS BUILD <FiArrowRight />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Studio Banner Strip */}
      <div className="mt-8 bg-charcoal text-paper p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <span className="text-[9px] tracking-[0.24em] uppercase text-white/50 block mb-1">
            DIRECT STUDIO ACCESS
          </span>
          <p className="font-display font-bold text-lg sm:text-2xl uppercase tracking-tight">
            NEED A CUSTOM WEBSITE, SAAS UI, OR TAILWIND DESIGN SYSTEM?
          </p>
        </div>
        <button
          onClick={() => onOpenHire("Custom Web Application")}
          className="shrink-0 bg-paper text-ink px-6 py-3 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-neutral-200 transition inline-flex items-center gap-2">
          HIRE LAKSHAN <FiArrowRight />
        </button>
      </div>
    </section>
  );
}
