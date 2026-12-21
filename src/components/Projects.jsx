import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  FiAlertCircle,
  FiBriefcase,
  FiFolder,
} from "react-icons/fi";

import { createPortal } from "react-dom";

import usePublishedProjects from "../hooks/usePublishedProjects";

import { OPEN_PROJECT_EVENT } from "./GameMarquee";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import SectionTitle from "./SectionTitle";

function ProjectsLoading() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {[0, 1, 2, 3].map(
        (item) => (
          <div
            key={item}
            className="glass-panel overflow-hidden rounded-3xl"
          >
            <div className="aspect-video animate-pulse bg-white/[0.06]" />

            <div className="space-y-4 p-6">
              <div className="h-3 w-24 animate-pulse rounded-full bg-white/[0.07]" />

              <div className="h-7 w-2/3 animate-pulse rounded-lg bg-white/[0.07]" />

              <div className="space-y-2">
                <div className="h-4 animate-pulse rounded bg-white/[0.05]" />

                <div className="h-4 w-4/5 animate-pulse rounded bg-white/[0.05]" />
              </div>
            </div>
          </div>
        ),
      )}
    </div>
  );
}

const PAGE_SIZE = 9;

const FILTERS = [
  "All",
  "Featured",
  "Google Play",
  "AR / VR",
  "Educational & Kids",
  "Puzzle & Casual",
  "Action & Adventure",
  "Simulation & Idle",
];

const GROUP_BY_CATEGORY = {
  Educational: "Educational & Kids",
  Kids: "Educational & Kids",
  Trivia: "Educational & Kids",
  App: "Educational & Kids",
  Puzzle: "Puzzle & Casual",
  "Match-3": "Puzzle & Casual",
  "Word Game": "Puzzle & Casual",
  Casual: "Puzzle & Casual",
  Arcade: "Puzzle & Casual",
  "Board Game": "Puzzle & Casual",
  "Card Game": "Puzzle & Casual",
  Music: "Puzzle & Casual",
  Social: "Puzzle & Casual",
  Action: "Action & Adventure",
  "Action RPG": "Action & Adventure",
  "Action Adventure": "Action & Adventure",
  Shooter: "Action & Adventure",
  Horror: "Action & Adventure",
  Platformer: "Action & Adventure",
  Adventure: "Action & Adventure",
  "Endless Runner": "Action & Adventure",
  Sports: "Action & Adventure",
  Simulation: "Simulation & Idle",
  "Idle Tycoon": "Simulation & Idle",
  AR: "AR / VR",
  VR: "AR / VR",
};

function getProjectGroups(project) {
  const groups = [];

  if (project.featured) groups.push("Featured");
  if (project.playStore) groups.push("Google Play");

  const group = GROUP_BY_CATEGORY[project.category];
  if (group) groups.push(group);

  if (
    group !== "AR / VR" &&
    project.technologies.some((tech) =>
      /\b(AR|VR)\b|AR Foundation|Oculus/.test(tech),
    )
  ) {
    groups.push("AR / VR");
  }

  return groups;
}

function Projects() {
  const {
    projects,
    loading,
    error,
  } = usePublishedProjects();

  const [
    activeCategory,
    setActiveCategory,
  ] = useState("All");

  const [
    selectedProject,
    setSelectedProject,
  ] = useState(null);

  const [visibleCount, setVisibleCount] =
    useState(PAGE_SIZE);

  const categories = useMemo(
    () =>
      FILTERS.filter(
        (filter) =>
          filter === "All" ||
          projects.some((project) =>
            getProjectGroups(project).includes(filter),
          ),
      ),
    [projects],
  );

  const filteredProjects =
    useMemo(() => {
      if (activeCategory === "All") {
        return projects;
      }

      return projects.filter((project) =>
        getProjectGroups(project).includes(activeCategory),
      );
    }, [projects, activeCategory]);

  const visibleProjects =
    filteredProjects.slice(0, visibleCount);

  useEffect(() => {
    const handleOpen = (event) => {
      const match = projects.find((project) => project.id === event.detail);
      if (match) setSelectedProject(match);
    };
    window.addEventListener(OPEN_PROJECT_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_PROJECT_EVENT, handleOpen);
  }, [projects]);

  useEffect(() => {
    if (!selectedProject) {
      return undefined;
    }

    const handleKeyDown = (
      event,
    ) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    document.body.style.overflow =
      "hidden";

    window.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      document.body.style.overflow =
        "";

      window.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="relative border-y border-white/[0.06] bg-ink-900/50 py-28"
    >
      <div className="container-shell">
        <SectionTitle
          level="02"
          eyebrow="Level select"
          title={`${projects.length} games & apps. Pick one to play.`}
          description="Mobile, AR, VR and WebGL titles I have built. Open any card for its features, tools and store link."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="cut-corners -mt-6 mb-12 flex max-w-3xl items-start gap-4 border border-brand-400/30 bg-brand-400/[0.06] px-5 py-4"
        >
          <span className="grid h-10 w-10 shrink-0 place-items-center bg-brand-400 text-lg text-ink-950">
            <FiBriefcase />
          </span>
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-[0.18em] text-brand-300">
              Built at Brain Game Studio, Lahore
            </p>
            <p className="mt-1.5 text-sm leading-6 text-slate-300">
              I worked on these projects while working at Brain Game Studio. Games on Google Play keep their store names; other projects are shown under different names.
            </p>
          </div>
        </motion.div>

        {loading && (
          <ProjectsLoading />
        )}

        {!loading && error && (
          <div className="glass-panel flex min-h-56 items-center justify-center rounded-3xl p-8 text-center">
            <div>
              <FiAlertCircle className="mx-auto text-4xl text-red-300" />

              <h3 className="mt-4 font-display text-xl font-semibold text-white">
                Unable to load projects
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-400">
                {error}
              </p>
            </div>
          </div>
        )}

        {!loading &&
          !error &&
          projects.length === 0 && (
            <div className="glass-panel flex min-h-56 items-center justify-center rounded-3xl p-8 text-center">
              <div>
                <FiFolder className="mx-auto text-4xl text-brand-300" />

                <h3 className="mt-4 font-display text-xl font-semibold text-white">
                  Projects coming soon
                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-400">
                  No published projects are
                  currently available.
                </p>
              </div>
            </div>
          )}

        {!loading &&
          !error &&
          projects.length > 0 && (
            <>
              <div className="mb-10 flex flex-wrap gap-2">
                {categories.map(
                  (category) => {
                    const isActive =
                      activeCategory ===
                      category;

                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => {
                          setActiveCategory(
                            category,
                          );
                          setVisibleCount(PAGE_SIZE);
                        }}
                        className={`cut-corners-sm focus-ring px-4 py-2.5 font-display text-xs font-bold uppercase tracking-[0.16em] transition ${
                          isActive
                            ? "bg-brand-400 text-ink-950 shadow-[0_0_24px_rgba(184,255,60,0.35)]"
                            : "border border-white/10 bg-white/[0.04] text-slate-400 hover:border-brand-400/40 hover:text-brand-300"
                        }`}
                      >
                        {category}
                        <span className={`ml-2 ${isActive ? "text-ink-950/60" : "text-slate-600"}`}>
                          {category === "All"
                            ? projects.length
                            : projects.filter((project) => getProjectGroups(project).includes(category)).length}
                        </span>
                      </button>
                    );
                  },
                )}
              </div>

              <motion.div
                layout
                className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
              >
                <AnimatePresence mode="popLayout">
                  {visibleProjects.map(
                    (
                      project,
                      index,
                    ) => (
                      <ProjectCard
                        key={
                          project.id
                        }
                        project={
                          project
                        }
                        index={index}
                        onOpen={
                          setSelectedProject
                        }
                      />
                    ),
                  )}
                </AnimatePresence>
              </motion.div>

              <div className="mt-12 flex flex-col items-center gap-4 text-sm text-slate-400">
                <div className="w-full max-w-xs">
                  <div className="mb-2 flex justify-between font-display text-[11px] uppercase tracking-[0.22em] text-slate-500">
                    <span>Explored</span>
                    <span>{visibleProjects.length} / {filteredProjects.length}</span>
                  </div>
                  <div className="h-1.5 bg-white/[0.06]">
                    <div
                      className="h-full bg-gradient-to-r from-brand-400 to-gold-400 transition-all duration-500"
                      style={{ width: `${(visibleProjects.length / Math.max(filteredProjects.length, 1)) * 100}%` }}
                    />
                  </div>
                </div>

                {visibleProjects.length < filteredProjects.length && (
                  <button
                    type="button"
                    onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                    className="cut-corners focus-ring border border-brand-400/50 bg-brand-400/10 px-7 py-3.5 font-display text-xs font-bold uppercase tracking-[0.2em] text-brand-300 transition hover:bg-brand-400 hover:text-ink-950"
                  >
                    Load next level +{Math.min(PAGE_SIZE, filteredProjects.length - visibleProjects.length)}
                  </button>
                )}
              </div>
            </>
          )}
      </div>

      {createPortal(
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => {
              setSelectedProject(
                null,
              );
            }}
          />
        )}
      </AnimatePresence>,
      document.body,
      )}
    </section>
  );
}

export default Projects;