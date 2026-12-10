/* Turns a stored path like "projects/x/01.webp" into a URL the site can load. */
export function asset(path) {
  if (!path) return "";
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
}
