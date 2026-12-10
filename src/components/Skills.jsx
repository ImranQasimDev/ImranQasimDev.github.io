import { motion } from "framer-motion";

import {
  FiActivity,
  FiBarChart2,
  FiBell,
  FiCloud,
  FiCode,
  FiCpu,
  FiDatabase,
  FiGithub,
  FiLayers,
  FiPackage,
  FiServer,
  FiZap,
} from "react-icons/fi";

import {
  SiAndroid,
  SiFirebase,
  SiGit,
  SiUnity,
} from "react-icons/si";

// import { skillGroups } from "../data/portfolioData";

import useSiteContent from "../hooks/useSiteContent";

import SectionTitle from "./SectionTitle";

const skillIcons = {
  unity: SiUnity,
  code: FiCode,
  git: SiGit,
  github: FiGithub,
  package: FiPackage,
  layers: FiLayers,
  animation: FiZap,
  activity: FiActivity,
  firebase: SiFirebase,
  cloud: FiCloud,
  database: FiDatabase,
  bell: FiBell,
  android: SiAndroid,
  cpu: FiCpu,
  server: FiServer,
  analytics: FiBarChart2,
};

const RARITY = [
  { label: "Legendary", text: "text-gold-300", line: "from-gold-400", slot: "hover:border-gold-400/70 hover:shadow-[inset_0_0_24px_rgba(255,197,61,0.18)]", icon: "text-gold-300" },
  { label: "Epic", text: "text-accent-300", line: "from-accent-400", slot: "hover:border-accent-400/70 hover:shadow-[inset_0_0_24px_rgba(255,79,157,0.18)]", icon: "text-accent-300" },
  { label: "Rare", text: "text-sky-300", line: "from-sky-400", slot: "hover:border-sky-400/70 hover:shadow-[inset_0_0_24px_rgba(56,189,248,0.18)]", icon: "text-sky-300" },
  { label: "Mythic", text: "text-brand-300", line: "from-brand-400", slot: "hover:border-brand-400/70 hover:shadow-[inset_0_0_24px_rgba(184,255,60,0.18)]", icon: "text-brand-300" },
];

function Skills() {
  const { skillGroups } = useSiteContent();

  return (
    <section id="skills" className="relative py-28">
      <div className="container-shell">
        <SectionTitle
          level="03"
          eyebrow="Inventory"
          title="The loadout I bring to every build."
          description="Tools, platforms and services I use to take a Unity game from prototype to the store."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {skillGroups.map((skillGroup, groupIndex) => {
            const rarity = RARITY[groupIndex % RARITY.length];

            return (
              <motion.article
                key={skillGroup.category}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: groupIndex * 0.08, ease: "easeOut" }}
                className="glass-panel cut-corners-lg relative overflow-hidden p-6 sm:p-7"
              >
                <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${rarity.line} to-transparent`} />

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-bold uppercase tracking-wide text-white">{skillGroup.category}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-slate-500">{skillGroup.description}</p>
                  </div>
                  <span className={`shrink-0 font-display text-[11px] font-semibold uppercase tracking-[0.24em] ${rarity.text}`}>
                    ◆ {rarity.label}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {skillGroup.skills.map((skill, skillIndex) => {
                    const Icon = skillIcons[skill.icon] || FiCode;

                    return (
                      <div
                        key={skill.name}
                        className={`group relative flex aspect-square flex-col items-center justify-center gap-3 border border-white/[0.08] bg-ink-950/60 p-3 text-center transition duration-300 hover:-translate-y-1 ${rarity.slot}`}
                      >
                        <span className="absolute left-1.5 top-1 font-display text-[10px] text-slate-600">
                          {skillIndex + 1}
                        </span>
                        <Icon className={`text-3xl transition duration-300 group-hover:scale-110 ${rarity.icon}`} />
                        <p className="font-display text-xs font-semibold uppercase leading-4 tracking-wide text-slate-200">
                          {skill.name}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
