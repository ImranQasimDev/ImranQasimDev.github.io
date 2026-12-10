import { Suspense, lazy, useEffect } from "react";
import { Route, Routes, useParams } from "react-router-dom";

import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import GameMarquee from "./components/GameMarquee";
import Hero from "./components/Hero";
import NotFound from "./components/NotFound";
import PortfolioSeo from "./components/PortfolioSeo";
import Projects from "./components/Projects";
import PublicSiteLayout from "./components/PublicSiteLayout";
import Skills from "./components/Skills";

const AdminApp = lazy(() => import("./admin/AdminApp"));

/* Sections that can be opened directly, e.g. /#contact or /#/projects */
const SECTIONS = ["home", "games", "about", "projects", "skills", "experience", "contact"];

function scrollToSection(section) {
  window.setTimeout(() => {
    document.getElementById(section)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 120);
}

function PortfolioWebsite({ section }) {
  useEffect(() => {
    if (section) scrollToSection(section);
  }, [section]);

  return (
    <PublicSiteLayout>
      <PortfolioSeo />
      <Hero />
      <GameMarquee />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <Contact />
    </PublicSiteLayout>
  );
}

function SectionRoute() {
  const { section = "" } = useParams();
  const id = section.toLowerCase();

  if (!SECTIONS.includes(id)) return <NotFound />;

  return <PortfolioWebsite section={id} />;
}

function App() {
  // Plain "#section" links would be read by the hash router as a page;
  // scroll to the section instead.
  useEffect(() => {
    const handleClick = (event) => {
      const link = event.target.closest?.('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute("href").slice(1);
      if (!id || id.startsWith("/")) return;
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <Routes>
      <Route path="/" element={<PortfolioWebsite />} />
      <Route
        path="/admin"
        element={
          <Suspense fallback={<div className="min-h-screen bg-ink-950" />}>
            <AdminApp />
          </Suspense>
        }
      />
      <Route path="/:section" element={<SectionRoute />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
