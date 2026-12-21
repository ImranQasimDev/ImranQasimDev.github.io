import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiPlay } from "react-icons/fi";
import { SiGoogleplay } from "react-icons/si";

function ProjectCard({ project, index, onOpen }) {
  const technologies = Array.isArray(project.technologies) ? project.technologies : [];
  const cover = project.coverImage?.url || "";
  const hasVideo = Array.isArray(project.videos) && project.videos.length > 0;

  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [7, -7]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-7, 7]), { stiffness: 200, damping: 20 });
  const glareX = useTransform(pointerX, [0, 1], ["0%", "100%"]);
  const glareY = useTransform(pointerY, [0, 1], ["0%", "100%"]);
  const glare = useTransform(
    [glareX, glareY],
    ([x, y]) => `radial-gradient(circle at ${x} ${y}, rgba(184,255,60,0.12), transparent 45%)`,
  );

  const handleMove = (event) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: (index % 9) * 0.04 }}
      style={{ perspective: 1000 }}
    >
      <motion.button
        type="button"
        onClick={() => onOpen(project)}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="cut-corners-lg focus-ring group relative block h-full w-full overflow-hidden border border-white/[0.09] bg-ink-850 text-left transition-colors duration-300 hover:border-brand-400/50"
        aria-label={`Open details for ${project.title}`}
      >
        <div className={`relative overflow-hidden bg-ink-950 ${cover ? "aspect-video" : "h-24"}`}>
          {!cover && project.appIcon && (
            <img src={project.appIcon} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full scale-150 object-cover opacity-30 blur-2xl" />
          )}
          {!cover && <div className="grid-background absolute inset-0 opacity-40" />}
          {cover && (
            <>
              <img src={cover} alt="" aria-hidden="true" loading="lazy" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl" />
              <img
                src={cover}
                alt={`${project.title} cover`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-contain transition duration-700 group-hover:scale-[1.06]"
              />
            </>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-850 via-transparent to-transparent" />
          <div className="scanlines absolute inset-0 opacity-0 transition group-hover:opacity-100" />

          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            <span className="cut-corners-sm bg-ink-950/85 px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-brand-300 backdrop-blur">
              {project.category}
            </span>
            {(project.platforms || []).map((platform) => (
              <span key={platform} className="cut-corners-sm bg-ink-950/85 px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-slate-300 backdrop-blur">
                {platform}
              </span>
            ))}
            {project.featured && (
              <span className="cut-corners-sm bg-gold-400 px-2.5 py-1 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-ink-950">
                ★ Featured
              </span>
            )}
          </div>

          <div className="absolute right-3 top-3 flex gap-1.5">
            {project.playStore && (
              <span title="On Google Play" className="grid h-7 w-7 place-items-center bg-ink-950/85 text-xs text-brand-300 backdrop-blur">
                <SiGoogleplay />
              </span>
            )}
            {hasVideo && (
              <span title="Gameplay video" className="grid h-7 w-7 place-items-center bg-ink-950/85 text-xs text-accent-300 backdrop-blur">
                <FiPlay />
              </span>
            )}
          </div>

          <div className="absolute inset-0 grid place-items-center opacity-0 transition duration-300 group-hover:opacity-100">
            <span className="cut-corners flex items-center gap-2 bg-brand-400 px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.2em] text-ink-950 shadow-[0_0_30px_rgba(184,255,60,0.5)]">
              <FiPlay /> Inspect
            </span>
          </div>
        </div>

        <div className="relative p-5 pt-4">
          <div className="flex items-center gap-3">
            {project.appIcon && (
              <img src={project.appIcon} alt="" loading="lazy" className="-mt-10 h-16 w-16 shrink-0 rounded-2xl border-2 border-ink-850 shadow-lg transition duration-300 group-hover:scale-110" />
            )}
            <h3 className="font-display text-xl font-bold uppercase leading-tight tracking-wide text-white">{project.title}</h3>
          </div>

          <p className="mt-3 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-slate-400">{project.summary}</p>

          {technologies.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {technologies.slice(0, 4).map((technology) => (
                <span key={technology} className="border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-display text-[11px] uppercase tracking-wider text-slate-400">
                  {technology}
                </span>
              ))}
            </div>
          )}
        </div>

        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glare }}
        />
      </motion.button>
    </motion.article>
  );
}

export default ProjectCard;
