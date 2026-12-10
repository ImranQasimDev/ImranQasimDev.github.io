import { FiArrowLeft, FiHome } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";

function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-ink-950 px-4 py-10 text-slate-100">
      <div className="grid-background pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="scanlines pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute left-[10%] top-[15%] h-72 w-72 rounded-full bg-brand-400/10 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-[10%] right-[8%] h-80 w-80 rounded-full bg-accent-500/10 blur-3xl" aria-hidden="true" />

      <section className="hud-frame relative z-10 w-full max-w-xl">
        <div className="glass-panel cut-corners-lg p-8 text-center sm:p-10">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-accent-300">Error 404</p>
          <p className="glitch mt-3 font-display text-6xl font-bold uppercase text-white sm:text-7xl" data-text="Game over">
            Game over
          </p>
          <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-slate-400">
            This level does not exist. Head back to the main menu to see my games and projects.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/"
              className="cut-corners focus-ring inline-flex items-center justify-center gap-2 bg-brand-400 px-6 py-3.5 font-display text-sm font-bold uppercase tracking-[0.18em] text-ink-950 transition hover:bg-white"
            >
              <FiHome /> Main menu
            </Link>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="cut-corners focus-ring inline-flex items-center justify-center gap-2 border border-white/15 bg-white/[0.04] px-6 py-3.5 font-display text-sm font-bold uppercase tracking-[0.18em] text-white transition hover:border-brand-400/60 hover:text-brand-300"
            >
              <FiArrowLeft /> Go back
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}

export default NotFound;
