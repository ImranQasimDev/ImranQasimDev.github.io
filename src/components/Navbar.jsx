import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { useLocation, useNavigate } from "react-router-dom";

import useSiteContent from "../hooks/useSiteContent";

function Navbar() {
  const { navigation, profile } = useSiteContent();
  const location = useLocation();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navigationItems = Array.isArray(navigation) ? navigation : [];
  const isHome = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return undefined;
    const ids = navigationItems.map((item) => item.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHome, navigation]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const scrollToSection = (sectionReference) => {
    const sectionId = sectionReference.replace("#", "");

    if (!isHome) {
      navigate("/");
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 140);
      return;
    }

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setMenuOpen(false);
  };

  const goHome = () => {
    if (isHome) {
      scrollToSection("#home");
    } else {
      navigate("/");
    }
  };


  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || !isHome ? "border-b border-white/[0.08] bg-ink-950/85 backdrop-blur-xl" : "bg-transparent"
      }`}
    >
      <nav className="container-shell flex h-20 items-center justify-between gap-4" aria-label="Main navigation">
        <button
          type="button"
          onClick={goHome}
          className="focus-ring group flex shrink-0 items-center gap-3 text-left"
          aria-label={`${profile.name} home`}
        >
          <span className="cut-corners-sm grid h-10 w-10 place-items-center bg-brand-400 font-display text-base font-bold text-ink-950 transition group-hover:bg-white">
            {profile.initials}
          </span>
          <span className="hidden leading-tight sm:block lg:hidden xl:block">
            <span className="block font-display text-sm font-bold uppercase tracking-[0.14em] text-white">{profile.name}</span>
            <span className="block font-display text-[10px] uppercase tracking-[0.28em] text-slate-500">Unity · Game Dev</span>
          </span>
        </button>

        <div className="hidden min-w-0 items-center justify-end gap-1 lg:flex">
          {navigationItems.map((item, index) => {
            const isActive = isHome && activeSection === item.href.replace("#", "");
            return (
              <button
                key={`${item.label}-${item.href}`}
                type="button"
                onClick={() => scrollToSection(item.href)}
                className={`focus-ring relative shrink-0 px-2.5 py-2 font-display text-xs font-semibold uppercase tracking-[0.12em] transition ${
                  isActive ? "text-brand-300" : "text-slate-400 hover:text-white"
                }`}
              >
                <span className="mr-1 text-[10px] text-slate-600">0{index}</span>
                {item.label}
                {isActive && (
                  <motion.span layoutId="nav-active" className="absolute inset-x-2.5 -bottom-0.5 h-[2px] bg-brand-400 shadow-[0_0_10px_rgba(184,255,60,0.8)]" />
                )}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => scrollToSection("#contact")}
            className="cut-corners-sm focus-ring ml-3 shrink-0 bg-brand-400 px-4 py-2.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-ink-950 transition hover:bg-white"
          >
            Hire me
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((currentValue) => !currentValue)}
          className="cut-corners-sm focus-ring grid h-11 w-11 place-items-center border border-white/10 bg-white/5 text-xl text-white lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-white/10 bg-ink-950/98 px-4 pb-6 pt-4 backdrop-blur-xl lg:hidden"
          >
            <div className="container-shell flex flex-col gap-1">
              {navigationItems.map((item, index) => (
                <button
                  key={`${item.label}-${item.href}`}
                  type="button"
                  onClick={() => scrollToSection(item.href)}
                  className="focus-ring flex items-center gap-3 px-4 py-3 text-left font-display text-base font-semibold uppercase tracking-[0.16em] text-slate-200 transition hover:bg-white/5 hover:text-brand-300"
                >
                  <span className="text-xs text-slate-600">0{index}</span>
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => scrollToSection("#contact")}
                className="cut-corners focus-ring mt-3 bg-brand-400 px-4 py-3 text-center font-display font-bold uppercase tracking-[0.18em] text-ink-950"
              >
                Hire me
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
