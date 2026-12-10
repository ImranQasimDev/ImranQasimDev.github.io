import { motion } from "framer-motion";
import { FiAward, FiCheckSquare, FiFlag } from "react-icons/fi";

import useSiteContent from "../hooks/useSiteContent";
import SectionTitle from "./SectionTitle";

function Experience() {
  const { experience } = useSiteContent();
  const isEducationEntry = (entry) => !entry.highlights?.length && /BS|Degree|University/i.test(`${entry.role} ${entry.company}`);
  const jobCount = experience.filter((entry) => !isEducationEntry(entry)).length;

  return (
    <section id="experience" className="relative py-28">
      <div className="container-shell">
        <SectionTitle
          level="04"
          eyebrow="Quest log"
          title="Studios I have levelled up with."
          description="Every role, the main quest and the objectives I completed along the way."
        />

        <div className="relative space-y-6 before:absolute before:bottom-6 before:left-[19px] before:top-6 before:w-[2px] before:bg-gradient-to-b before:from-brand-400 before:via-accent-400 before:to-transparent sm:before:left-[23px]">
          {experience.map((entry, index) => {
            const isEducation = isEducationEntry(entry);
            const isActive = index === 0;
            const Icon = isEducation ? FiAward : FiFlag;

            return (
              <motion.article
                key={`${entry.role}-${index}`}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.06, ease: "easeOut" }}
                className="relative pl-14 sm:pl-16"
              >
                <div
                  className={`cut-corners-sm absolute left-0 top-6 grid h-10 w-10 place-items-center text-lg sm:h-12 sm:w-12 ${
                    isActive ? "bg-brand-400 text-ink-950 shadow-[0_0_30px_rgba(184,255,60,0.45)]" : "border border-white/15 bg-ink-900 text-brand-300"
                  }`}
                >
                  <Icon />
                </div>

                <div className={`glass-panel cut-corners-lg p-6 sm:p-8 ${isActive ? "border-brand-400/30" : ""}`}>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="font-display text-[11px] font-semibold uppercase tracking-[0.26em] text-slate-500">
                        {isEducation ? "Training arc" : `Quest ${String(jobCount - index).padStart(2, "0")}`}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-bold uppercase tracking-wide text-white">{entry.role}</h3>
                      <p className="mt-1 font-medium text-accent-300">{entry.company}</p>
                    </div>

                    <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                      {entry.period && (
                        <span className="font-display text-sm font-semibold uppercase tracking-[0.14em] text-slate-300">{entry.period}</span>
                      )}
                      <span
                        className={`cut-corners-sm px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.2em] ${
                          isActive ? "bg-brand-400 text-ink-950" : "bg-white/[0.06] text-slate-400"
                        }`}
                      >
                        {isActive ? "● Latest quest" : isEducation ? "Unlocked" : "Completed"}
                      </span>
                    </div>
                  </div>

                  {entry.description && <p className="mt-5 leading-7 text-slate-400">{entry.description}</p>}

                  {entry.highlights?.length > 0 && (
                    <ul className="mt-6 grid gap-3 border-t border-white/[0.07] pt-5 md:grid-cols-2">
                      {entry.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3 text-sm leading-6 text-slate-300">
                          <FiCheckSquare className="mt-1 shrink-0 text-brand-300" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Experience;
