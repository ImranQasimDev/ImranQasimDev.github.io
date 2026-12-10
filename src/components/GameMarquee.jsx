import usePublishedProjects from "../hooks/usePublishedProjects";

export const OPEN_PROJECT_EVENT = "portfolio:open-project";

export function openProject(slug) {
  window.dispatchEvent(new CustomEvent(OPEN_PROJECT_EVENT, { detail: slug }));
}

function Tile({ project }) {
  const cover = project.coverImage?.url || "";

  return (
    <button
      type="button"
      onClick={() => openProject(project.id)}
      className="cut-corners group relative aspect-video w-60 shrink-0 overflow-hidden border border-white/10 bg-ink-850 text-left sm:w-72"
      aria-label={`Open ${project.title}`}
      tabIndex={-1}
    >
      {cover && (
        <img
          src={cover}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-110 group-hover:opacity-100"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/95 via-ink-950/20 to-transparent" />
      <div className="absolute bottom-2.5 left-3 right-3 flex items-center gap-2">
        {project.appIcon && (
          <img src={project.appIcon} alt="" loading="lazy" className="h-7 w-7 shrink-0 rounded-md border border-white/20" />
        )}
        <span className="truncate font-display text-sm font-semibold uppercase tracking-wide text-white">
          {project.title}
        </span>
      </div>
      <span className="absolute right-2 top-2 bg-ink-950/80 px-2 py-0.5 font-display text-[10px] uppercase tracking-[0.18em] text-brand-300 opacity-0 transition group-hover:opacity-100">
        View
      </span>
    </button>
  );
}

function Row({ items, reverse = false }) {
  return (
    <div className="marquee-mask group/row flex overflow-hidden">
      <div
        className={`flex w-max animate-marquee gap-4 pr-4 group-hover/row:[animation-play-state:paused] ${
          reverse ? "[animation-direction:reverse]" : ""
        }`}
      >
        {[...items, ...items].map((project, index) => (
          <Tile key={`${project.id}-${index}`} project={project} />
        ))}
      </div>
    </div>
  );
}

function GameMarquee() {
  const { projects } = usePublishedProjects();
  const withCovers = projects.filter((project) => project.coverImage?.url);

  if (withCovers.length < 6) return null;

  const half = Math.ceil(withCovers.length / 2);
  const first = withCovers.slice(0, half);
  const second = withCovers.slice(half);

  return (
    <section id="games" aria-label="Game library" className="relative border-y border-white/[0.06] bg-ink-900/60 py-10">
      <div className="container-shell mb-6 flex items-center justify-between gap-4">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
          <span className="text-brand-300">// </span>Game library · {projects.length} titles loaded
        </p>
        <a
          href="#projects"
          className="font-display text-xs font-semibold uppercase tracking-[0.25em] text-slate-400 transition hover:text-brand-300"
        >
          Browse all →
        </a>
      </div>
      <div className="space-y-4">
        <Row items={first} />
        <Row items={second} reverse />
      </div>
    </section>
  );
}

export default GameMarquee;
