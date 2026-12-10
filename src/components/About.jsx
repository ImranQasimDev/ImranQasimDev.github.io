import { motion } from "framer-motion";
import { FiCloud, FiMapPin, FiServer, FiSmartphone, FiTarget } from "react-icons/fi";

import useSiteContent from "../hooks/useSiteContent";
import SectionTitle from "./SectionTitle";

const focusIcons = {
  gamepad: FiTarget,
  mobile: FiSmartphone,
  cloud: FiCloud,
  server: FiServer,
};

const HOTKEYS = ["Q", "W", "E", "R"];
const TONES = [
  { text: "text-brand-300", border: "hover:border-brand-400/60", key: "bg-brand-400", glow: "group-hover:shadow-[0_0_40px_rgba(184,255,60,0.15)]" },
  { text: "text-accent-300", border: "hover:border-accent-400/60", key: "bg-accent-400", glow: "group-hover:shadow-[0_0_40px_rgba(255,79,157,0.15)]" },
  { text: "text-gold-300", border: "hover:border-gold-400/60", key: "bg-gold-400", glow: "group-hover:shadow-[0_0_40px_rgba(255,197,61,0.15)]" },
  { text: "text-sky-300", border: "hover:border-sky-400/60", key: "bg-sky-400", glow: "group-hover:shadow-[0_0_40px_rgba(56,189,248,0.15)]" },
];

const TRAITS = ["Clean architecture", "Reusable systems", "Mobile performance", "Gameplay feel", "Shipping on time"];

function About() {
  const { profile, focusAreas } = useSiteContent();

  return (
    <section id="about" className="relative py-28">
      <div className="container-shell">
        <SectionTitle
          level="01"
          eyebrow="Character profile"
          title="I turn game ideas into systems that ship."
        />

        <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <motion.article
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="hud-frame"
          >
            <div className="glass-panel cut-corners-lg h-full p-7 sm:p-9">
              <p className="font-display text-xs uppercase tracking-[0.3em] text-slate-500">// Backstory</p>
              <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">{profile.about}</p>

              <div className="mt-8 flex flex-wrap gap-2">
                {TRAITS.map((trait) => (
                  <span
                    key={trait}
                    className="cut-corners-sm border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-slate-300"
                  >
                    + {trait}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6 text-sm text-slate-400">
                <FiMapPin className="text-brand-300" />
                {profile.location}
              </div>
            </div>
          </motion.article>

          <div>
            <p className="mb-4 font-display text-xs uppercase tracking-[0.3em] text-slate-500">// Abilities</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {focusAreas.map((focusArea, index) => {
                const Icon = focusIcons[focusArea.icon] || FiTarget;
                const tone = TONES[index % TONES.length];

                return (
                  <motion.article
                    key={focusArea.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, delay: index * 0.08, ease: "easeOut" }}
                    className={`group glass-panel cut-corners relative p-5 transition duration-300 hover:-translate-y-1 ${tone.border} ${tone.glow}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className={`grid h-12 w-12 place-items-center border border-white/10 bg-white/[0.04] text-2xl ${tone.text}`}>
                        <Icon />
                      </div>
                      <kbd
                        className={`cut-corners-sm grid h-8 w-8 place-items-center font-display text-sm font-bold text-ink-950 ${tone.key}`}
                      >
                        {HOTKEYS[index % HOTKEYS.length]}
                      </kbd>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold uppercase tracking-wide text-white">{focusArea.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{focusArea.description}</p>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
