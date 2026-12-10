import { motion, useScroll, useSpring } from "framer-motion";

function BackgroundEffects() {
  const { scrollYProgress } = useScroll();
  const xp = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <div className="grid-background absolute inset-0" />
        <div className="absolute -left-40 top-[-10rem] h-[34rem] w-[34rem] rounded-full bg-brand-400/[0.07] blur-[120px]" />
        <div className="absolute -right-40 top-[30%] h-[36rem] w-[36rem] rounded-full bg-accent-500/[0.08] blur-[130px]" />
        <div className="absolute bottom-[-12rem] left-1/3 h-[28rem] w-[28rem] rounded-full bg-gold-400/[0.05] blur-[120px]" />
        <div className="noise absolute inset-0 opacity-[0.035] mix-blend-overlay" />
      </div>

      <div className="scanlines pointer-events-none fixed inset-0 z-[60]" aria-hidden="true" />

      {/* Scroll progress shown as an XP bar */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] bg-white/5" aria-hidden="true">
        <motion.div
          style={{ scaleX: xp }}
          className="h-full origin-left bg-gradient-to-r from-brand-400 via-gold-400 to-accent-400 shadow-[0_0_12px_rgba(184,255,60,0.7)]"
        />
      </div>
    </>
  );
}

export default BackgroundEffects;
