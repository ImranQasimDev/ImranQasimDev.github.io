/*
 * All public portfolio content lives in src/content/site.json and
 * src/content/projects.json. Edit it from the admin panel at /#/admin,
 * or edit the JSON files directly.
 */
import site from "../content/site.json";
import { asset } from "./asset";

export const profile = {
  ...site.profile,
  avatar: site.profile.avatar ? { url: asset(site.profile.avatar) } : null,
  resumeUrl: asset(site.profile.resume),
};

export const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const focusAreas = site.focusAreas || [];
export const skillGroups = site.skillGroups || [];
export const experience = site.experience || [];

export { projects } from "./projects";
