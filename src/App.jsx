import { Route, Routes } from "react-router-dom";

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

function PortfolioWebsite() {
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

function App() {
  return (
    <Routes>
      <Route path="/" element={<PortfolioWebsite />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
