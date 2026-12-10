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
  FiFolder,
} from "react-icons/fi";

import { createPortal } from "react-dom";

import usePublishedProjects from "../hooks/usePublishedProjects";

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
      className="border-y border-white/5 bg-white/[0.015] py-24"
    >
      <div className="container-shell">
        <SectionTitle
          eyebrow="Portfolio"
          title="60+ games and apps across mobile, AR, VR and WebGL."
          description="Select a project to see screenshots, gameplay videos, features, technologies and its Google Play link."
        />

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
              <div className="mb-8 flex flex-wrap gap-2">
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
                        className={`focus-ring rounded-full px-4 py-2 text-sm font-semibold transition ${
                          isActive
                            ? "bg-brand-400 text-ink-950"
                            : "border border-white/10 bg-white/5 text-slate-300 hover:border-brand-400/30 hover:text-brand-300"
                        }`}
                      >
                        {category}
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

              <div className="mt-10 flex flex-col items-center gap-3 text-sm text-slate-400">
                <p>
                  Showing {visibleProjects.length} of {filteredProjects.length} projects
                </p>

                {visibleProjects.length < filteredProjects.length && (
                  <button
                    type="button"
                    onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                    className="focus-ring rounded-xl border border-brand-400/35 bg-brand-400/10 px-6 py-3 font-semibold text-brand-300 transition hover:border-brand-300 hover:bg-brand-400/15"
                  >
                    Show more projects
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