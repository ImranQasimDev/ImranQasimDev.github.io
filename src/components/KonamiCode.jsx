import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const SEQUENCE = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
const COLORS = ["#b8ff3c", "#ff4f9d", "#ffc53d", "#38bdf8", "#ffffff"];

function KonamiCode() {
  const [unlocked, setUnlocked] = useState(false);
  const [pixels, setPixels] = useState([]);

  useEffect(() => {
    let position = 0;
    const handleKey = (event) => {
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      position = key === SEQUENCE[position] ? position + 1 : key === SEQUENCE[0] ? 1 : 0;
      if (position === SEQUENCE.length) {
        position = 0;
        setPixels(
          Array.from({ length: 70 }, (_, id) => ({
            id: `${Date.now()}-${id}`,
            x: (Math.random() - 0.5) * window.innerWidth,
            y: -Math.random() * window.innerHeight * 0.8,
            rotate: Math.random() * 720,
            color: COLORS[id % COLORS.length],
            size: 6 + Math.round(Math.random() * 8),
          })),
        );
        setUnlocked(true);
        window.setTimeout(() => setUnlocked(false), 4200);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <AnimatePresence>
      {unlocked && (
        <motion.div className="pointer-events-none fixed inset-0 z-[80] overflow-hidden" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
          {pixels.map((pixel) => (
            <motion.span
              key={pixel.id}
              className="absolute bottom-0 left-1/2"
              style={{ width: pixel.size, height: pixel.size, background: pixel.color }}
              initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
              animate={{ x: pixel.x, y: pixel.y, rotate: pixel.rotate, opacity: 0 }}
              transition={{ duration: 2.4, ease: "easeOut" }}
            />
          ))}
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="cut-corners absolute bottom-10 left-1/2 -translate-x-1/2 border border-brand-400/60 bg-ink-950/95 px-6 py-4 text-center shadow-[0_0_50px_rgba(184,255,60,0.35)]"
          >
            <p className="font-display text-xs font-bold uppercase tracking-[0.3em] text-brand-300">Cheat unlocked</p>
            <p className="mt-1 font-display text-lg font-bold uppercase text-white">+30 lives · Now hire Imran 🎮</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default KonamiCode;
