/* Project data lives in src/content/projects.json and is edited from the admin panel (/#/admin). */
import rawProjects from "../content/projects.json";
import { asset } from "./asset";

export const projects = rawProjects
  .filter((project) => project.published !== false)
  .map((project) => ({
    ...project,
    coverImage: asset(project.coverImage),
    appIcon: asset(project.appIcon),
    screenshots: (project.screenshots || []).map(asset),
    videos: (project.videos || []).map((video) => ({ ...video, thumbnail: asset(video.thumbnail) })),
  }));
