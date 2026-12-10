import useSiteContent from "../hooks/useSiteContent";

function Footer() {
  const { profile } = useSiteContent();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-ink-950 py-10">
      <div className="container-shell flex flex-col gap-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display uppercase tracking-[0.2em]">
          <span className="text-brand-300">Thanks for playing</span> · © {new Date().getFullYear()} {profile.name}
        </p>
        <p className="font-display text-xs uppercase tracking-[0.2em] text-slate-600">
          Built with React · Hint: try the Konami code
        </p>
      </div>
    </footer>
  );
}

export default Footer;
