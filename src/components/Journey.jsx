import { JOURNEY_TIMELINE } from "../data/portfolioData";
import { EditorialReveal } from "./MotionPrimitives";

export default function Journey() {
  return (
    <section
      id="journey"
      className="max-w-[1360px] mx-auto px-6 md:px-12 py-16 md:py-24 border-b border-hairline">
      <div className="max-w-4xl mx-auto">
        <EditorialReveal className="text-center mb-12">
          <p className="text-[10px] tracking-[0.24em] uppercase text-neutral-400 mb-2">
            CHRONOLOGY
          </p>
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-[-0.03em] uppercase">
            OUR JOURNEY
          </h2>
        </EditorialReveal>

        <div className="border-t border-hairline divide-y divide-hairline">
          {JOURNEY_TIMELINE.map((row) =>
            row.highlight ? (
              <div
                key={row.year}
                className="py-6 grid grid-cols-12 gap-4 items-center bg-mist border-y border-ink px-4 my-1">
                <div className="col-span-4 sm:col-span-3 font-display font-bold text-2xl sm:text-4xl tracking-tight text-ink">
                  {row.year}
                </div>
                <div className="col-span-8 sm:col-span-9 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="w-14 h-14 shrink-0 bg-charcoal text-paper flex items-center justify-center font-display font-bold text-xs tracking-widest">
                    {row.code}
                  </div>
                  <div className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                    <strong className="text-ink font-semibold uppercase tracking-wide block mb-0.5">
                      {row.title}
                    </strong>
                    {row.desc}
                  </div>
                </div>
              </div>
            ) : (
              <div
                key={row.year}
                className="py-6 grid grid-cols-12 gap-4 items-center hover:bg-mist/70 px-3 transition">
                <div className="col-span-4 sm:col-span-3 font-display font-bold text-xl sm:text-3xl tracking-tight">
                  {row.year}
                </div>
                <div className="col-span-8 sm:col-span-9 text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  <strong className="text-ink font-semibold uppercase tracking-wide block mb-0.5">
                    {row.title}
                  </strong>
                  {row.desc}
                </div>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
