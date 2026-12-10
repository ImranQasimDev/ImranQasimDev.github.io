import { motion } from "framer-motion";

function SectionTitle({ level, eyebrow, title, description, centered = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`relative mb-14 max-w-3xl ${centered ? "mx-auto text-center" : ""}`}
    >
      {level && (
        <span
          aria-hidden="true"
          className={`text-stroke pointer-events-none absolute -top-10 select-none font-display text-[6.5rem] font-bold leading-none sm:-top-14 sm:text-[9rem] ${
            centered ? "left-1/2 -translate-x-1/2" : "-left-2"
          }`}
        >
          {level}
        </span>
      )}

      <div className={`relative flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
        {level && (
          <span className="cut-corners-sm bg-brand-400 px-2.5 py-1 font-display text-xs font-bold tracking-[0.18em] text-ink-950">
            LVL {level}
          </span>
        )}
        <p className="font-display text-sm font-semibold uppercase tracking-[0.28em] text-brand-300">
          {eyebrow}
        </p>
        <span className="h-px w-16 bg-gradient-to-r from-brand-400/70 to-transparent" />
      </div>

      <h2 className="text-balance relative mt-5 font-display text-3xl font-bold uppercase leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {description && (
        <p className="relative mt-5 text-base leading-7 text-slate-400 sm:text-lg">{description}</p>
      )}
    </motion.div>
  );
}

export default SectionTitle;
