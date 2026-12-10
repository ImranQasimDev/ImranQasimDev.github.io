import { motion } from "framer-motion";
import { useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy, FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

import useSiteContent from "../hooks/useSiteContent";

function Contact() {
  const { profile } = useSiteContent();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const phoneDigits = (profile.phone || "").replace(/[^\d+]/g, "");

  const links = [
    profile.phone && { href: `tel:${phoneDigits}`, label: "Call", sub: profile.phone, Icon: FiPhone, external: false },
    profile.phone && { href: `https://wa.me/${phoneDigits.replace("+", "")}`, label: "WhatsApp", sub: profile.phone, Icon: FaWhatsapp },
    profile.github && { href: profile.github, label: "GitHub", sub: "ImranQasimDev", Icon: FiGithub },
    profile.linkedin && { href: profile.linkedin, label: "LinkedIn", sub: "Muhammad Imran Qasim", Icon: FiLinkedin },
  ].filter(Boolean);

  return (
    <section id="contact" className="relative py-28">
      <div className="container-shell">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="hud-frame"
        >
          <div className="cut-corners-lg relative overflow-hidden border border-white/10 bg-ink-850">
            <div className="grid-background absolute inset-0 opacity-70" />
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent-500/20 blur-3xl" />
            <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-brand-400/15 blur-3xl" />

            <div className="relative grid gap-10 p-7 sm:p-12 lg:grid-cols-[1.3fr_0.7fr] lg:p-14">
              <div>
                <div className="flex items-center gap-3">
                  <span className="cut-corners-sm bg-accent-400 px-2.5 py-1 font-display text-xs font-bold tracking-[0.18em] text-ink-950">
                    LVL 05
                  </span>
                  <p className="font-display text-sm font-semibold uppercase tracking-[0.28em] text-accent-300">Co-op mode</p>
                </div>

                <h2 className="mt-6 font-display text-4xl font-bold uppercase leading-[0.95] tracking-tight text-white sm:text-6xl">
                  Ready, <span className="gradient-text">player two?</span>
                </h2>

                <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
                  Hiring for a Unity role, need a gameplay system built, or have a game that needs a developer to ship it?
                  Send me a message and let's build it together.
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                  <a
                    href={`mailto:${profile.email}`}
                    className="cut-corners focus-ring group inline-flex items-center gap-3 bg-brand-400 px-7 py-4 font-display text-sm font-bold uppercase tracking-[0.18em] text-ink-950 shadow-[0_0_40px_rgba(184,255,60,0.3)] transition hover:bg-white"
                  >
                    <FiMail /> Send email
                    <FiArrowUpRight className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="cut-corners focus-ring inline-flex items-center gap-3 border border-white/15 bg-white/[0.04] px-7 py-4 font-display text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:border-brand-400/60 hover:text-brand-300"
                  >
                    {copied ? <FiCheck /> : <FiCopy />}
                    {copied ? "Copied!" : "Copy email"}
                  </button>
                </div>

                <p className="mt-5 break-all font-display text-sm tracking-wide text-slate-500">
                  {profile.email}
                  {profile.phone && <span className="ml-3 whitespace-nowrap">· {profile.phone}</span>}
                </p>
              </div>

              <div className="flex flex-col justify-end gap-3">
                {links.map(({ href, label, sub, Icon, external = true }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    className="cut-corners focus-ring group flex items-center gap-4 border border-white/10 bg-ink-950/60 px-5 py-4 transition hover:border-brand-400/50"
                  >
                    <Icon className="text-2xl text-brand-300" />
                    <span className="flex-1">
                      <span className="block font-display text-sm font-bold uppercase tracking-[0.16em] text-white">{label}</span>
                      <span className="block text-xs text-slate-500">{sub}</span>
                    </span>
                    <FiArrowUpRight className="text-slate-500 transition group-hover:text-brand-300" />
                  </a>
                ))}
                <div className="cut-corners flex items-center gap-4 border border-white/10 bg-ink-950/40 px-5 py-4">
                  <FiMapPin className="text-2xl text-accent-300" />
                  <span className="text-sm text-slate-400">{profile.location}</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
