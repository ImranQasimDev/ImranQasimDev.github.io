import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FiArrowDownRight, FiDownload, FiGithub, FiLinkedin, FiMail, FiPlay } from "react-icons/fi";
import { SiUnity } from "react-icons/si";

import useSiteContent from "../hooks/useSiteContent";
import usePublishedProjects from "../hooks/usePublishedProjects";
import ParticleField from "./ParticleField";

const DEFAULT_ROLES = [
  "gameplay systems",
  "multiplayer games",
  "AR & VR worlds",
  "WebGL experiences",
  "hyper-casual hits",
  "idle tycoons",
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

function useTypewriter(words) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let delay = deleting ? 35 : 70;

    if (!deleting && text === word) delay = 1600;
    if (deleting && text === "") delay = 300;

    const timer = window.setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
      } else if (deleting && text === "") {
        setDeleting(false);
        setIndex((value) => value + 1);
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)));
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, deleting, index, words]);

  return text;
}

function PlayerCard({ profile }) {
  const rows = (profile.playerCard || []).slice(0, 4).map((row) => [row.label, row.value]);
  const shortName = profile.name.split(" ").slice(-2).join(" ");

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, rotate: 2 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
      className="relative mx-auto w-full max-w-[380px]"
    >
      <div className="absolute -inset-6 rounded-full bg-gradient-to-br from-brand-400/25 via-transparent to-accent-500/25 blur-3xl" />

      <div className="hud-frame relative animate-float">
        <div className="cut-corners-lg relative overflow-hidden border border-white/10 bg-ink-850/90 p-3 backdrop-blur">
          <div className="flex items-center justify-between px-2 pb-3 pt-1 font-display text-[11px] font-semibold uppercase tracking-[0.2em]">
            <span className="text-brand-300">Player 01</span>
            <span className="flex items-center gap-1.5 text-gold-300">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-gold-400" />
              Online
            </span>
          </div>

          <div className="cut-corners relative aspect-[4/4.3] overflow-hidden bg-ink-950">
            {profile.avatar?.url ? (
              <img src={profile.avatar.url} alt={profile.name} className="h-full w-full object-cover" />
            ) : (
              <div className="grid h-full place-items-center font-display text-6xl font-bold text-brand-300">
                {profile.initials}
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-transparent to-transparent" />
            <div className="scanlines absolute inset-0 opacity-60" />
            <div className="absolute inset-x-0 top-0 h-24 animate-scan bg-gradient-to-b from-transparent via-brand-400/10 to-transparent" />

            <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
              <div>
                <p className="font-display text-lg font-bold uppercase leading-tight text-white">{shortName}</p>
                <p className="font-display text-xs uppercase tracking-[0.2em] text-brand-300">{profile.role}</p>
              </div>
              <div className="cut-corners-sm grid h-12 w-12 place-items-center bg-brand-400 text-2xl text-ink-950">
                <SiUnity />
              </div>
            </div>
          </div>

          {rows.length > 0 && <dl className="mt-3 grid grid-cols-2 gap-2">
            {rows.map(([label, value]) => (
              <div key={label} className="border border-white/[0.07] bg-white/[0.03] px-3 py-2">
                <dt className="font-display text-[10px] uppercase tracking-[0.22em] text-slate-500">{label}</dt>
                <dd className="mt-0.5 truncate text-sm font-medium text-slate-200">{value}</dd>
              </div>
            ))}
          </dl>}
        </div>
      </div>
    </motion.div>
  );
}

function Hero() {
  const { profile } = useSiteContent();
  const { projects } = usePublishedProjects();
  const roles = profile.heroRoles?.length ? profile.heroRoles : DEFAULT_ROLES;
  const typed = useTypewriter(roles);

  const playStoreCount = projects.filter((project) => project.playStore).length;
  const years = new Date().getFullYear() - (profile.careerStartYear || 2021);

  const stats = [
    { value: `${projects.length}+`, label: "Games & apps" },
    { value: `${years}+`, label: "Years in Unity" },
    playStoreCount > 0 ? { value: `${playStoreCount}`, label: "On Google Play" } : null,
    profile.studios ? { value: `${profile.studios}`, label: "Game studios" } : null,
  ].filter(Boolean);

  return (
    <section id="home" className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-32">
      <ParticleField className="absolute inset-0 h-full w-full opacity-80" />

      <div className="container-shell relative grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr]">
        <motion.div variants={container} initial="hidden" animate="visible">
          <motion.div
            variants={item}
            className="cut-corners-sm mb-7 inline-flex items-center gap-3 border border-brand-400/30 bg-brand-400/[0.08] px-4 py-2 font-display text-xs font-semibold uppercase tracking-[0.22em] text-brand-300"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-400" />
            </span>
            {profile.availableForWork ? "Player 1 ready · open to work" : "Unity developer portfolio"}
          </motion.div>

          <motion.h1
            variants={item}
            className="font-display text-[2.6rem] font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-[5.4rem]"
          >
            <span className="glitch" data-text="Muhammad">Muhammad</span>
            <br />
            <span className="glitch" data-text="Imran Qasim">Imran Qasim</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 font-display text-xl font-semibold uppercase tracking-wide sm:text-2xl">
            <span className="gradient-text">{profile.role}</span>
          </motion.p>

          <motion.p
            variants={item}
            className="mt-5 flex min-h-[2rem] items-center font-display text-lg text-slate-300 sm:text-xl"
            aria-label={`I build ${roles.join(", ")}`}
          >
            <span className="mr-2 text-accent-400">&gt;</span>
            I build&nbsp;<span className="text-white">{typed}</span>
            <span className="ml-0.5 inline-block h-6 w-2.5 animate-blink bg-brand-400" />
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
            {profile.tagline}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="cut-corners focus-ring group inline-flex items-center gap-3 bg-brand-400 px-7 py-4 font-display text-sm font-bold uppercase tracking-[0.18em] text-ink-950 shadow-[0_0_40px_rgba(184,255,60,0.35)] transition hover:bg-white"
            >
              <FiPlay className="transition group-hover:scale-125" />
              Press start
            </a>

            <a
              href="#contact"
              className="cut-corners focus-ring inline-flex items-center gap-3 border border-white/15 bg-white/[0.04] px-7 py-4 font-display text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:border-accent-400 hover:text-accent-300"
            >
              <FiMail />
              Hire me
            </a>

            {profile.resumeUrl && (
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="cut-corners focus-ring inline-flex items-center gap-3 border border-white/15 bg-white/[0.04] px-7 py-4 font-display text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:border-gold-400 hover:text-gold-300"
              >
                <FiDownload />
                Download CV
              </a>
            )}

            <div className="flex items-center gap-2">
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile"
                  className="cut-corners-sm focus-ring grid h-12 w-12 place-items-center border border-white/10 bg-white/[0.04] text-xl text-slate-300 transition hover:border-brand-400/60 hover:text-brand-300"
                >
                  <FiGithub />
                </a>
              )}
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  className="cut-corners-sm focus-ring grid h-12 w-12 place-items-center border border-white/10 bg-white/[0.04] text-xl text-slate-300 transition hover:border-brand-400/60 hover:text-brand-300"
                >
                  <FiLinkedin />
                </a>
              )}
            </div>
          </motion.div>

          <motion.dl variants={item} className="mt-12 grid max-w-2xl grid-cols-2 gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-flow-col sm:auto-cols-fr sm:grid-cols-none">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-ink-900/90 px-4 py-4">
                <dd className="font-display text-3xl font-bold text-white">{stat.value}</dd>
                <dt className="mt-1 font-display text-[11px] uppercase tracking-[0.2em] text-slate-500">{stat.label}</dt>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <PlayerCard profile={profile} />
      </div>

      <a
        href="#games"
        className="focus-ring absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-display text-[11px] uppercase tracking-[0.3em] text-slate-500 transition hover:text-brand-300 md:flex"
      >
        Scroll to continue <FiArrowDownRight />
      </a>
    </section>
  );
}

export default Hero;
