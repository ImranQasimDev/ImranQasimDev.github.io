import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiAlertTriangle, FiCheckCircle, FiExternalLink, FiKey, FiLoader, FiLogOut, FiRotateCcw, FiUploadCloud } from "react-icons/fi";
import { Link } from "react-router-dom";

import { asset } from "../data/asset";
import { Button, MediaContext, inputClass } from "./fields";
import { GitHubClient, PROJECTS_JSON, SITE_JSON, detectRepo } from "./github";
import { fileToBase64, imageToWebp, uniqueName } from "./media";
import ProjectsEditor, { newKey } from "./ProjectsEditor";
import { AbilitiesEditor, ExperienceEditor, ProfileEditor, SkillsEditor } from "./SiteEditors";

const TOKEN_KEY = "portfolio-admin-token";
const TABS = [
  { id: "projects", label: "Projects" },
  { id: "profile", label: "Profile & contact" },
  { id: "abilities", label: "Abilities" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
];

const stripKeys = (projects) => projects.map(({ _key, ...project }) => project); // eslint-disable-line no-unused-vars
const toJson = (value) => `${JSON.stringify(value, null, 2)}\n`;

function readToken() {
  return sessionStorage.getItem(TOKEN_KEY) || localStorage.getItem(TOKEN_KEY) || "";
}

function Login({ onLogin }) {
  const [token, setToken] = useState("");
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { owner, repo } = detectRepo();

  const submit = async (event) => {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const client = new GitHubClient(token.trim());
      await client.verify();
      (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, token.trim());
      onLogin(client);
    } catch (loginError) {
      setError(loginError.status === 401 ? "This token is not valid or has expired." : loginError.message);
    }
    setBusy(false);
  };

  return (
    <div className="grid min-h-screen place-items-center px-4 py-12">
      <form onSubmit={submit} className="hud-frame w-full max-w-lg">
        <div className="glass-panel cut-corners-lg p-7 sm:p-9">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-brand-300">Admin panel</p>
          <h1 className="mt-2 font-display text-3xl font-bold uppercase text-white">Sign in</h1>
          <p className="mt-3 text-sm leading-6 text-slate-400">
            Changes are saved straight to your GitHub repository <span className="text-slate-200">{owner}/{repo}</span>, and
            the website updates about a minute later. Sign in with a GitHub access token.
          </p>

          <label className="mt-6 block">
            <span className="mb-1.5 block font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">GitHub token</span>
            <input
              type="password"
              autoComplete="current-password"
              className={inputClass}
              placeholder="github_pat_…"
              value={token}
              onChange={(event) => setToken(event.target.value)}
              required
            />
          </label>

          <label className="mt-3 flex items-center gap-2 text-sm text-slate-400">
            <input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="accent-[#b8ff3c]" />
            Remember me on this device
          </label>

          {error && <p className="mt-4 border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-200">{error}</p>}

          <Button type="submit" variant="primary" className="mt-6 w-full py-3.5" disabled={busy || !token.trim()}>
            {busy ? <FiLoader className="animate-spin" /> : <FiKey />} {busy ? "Checking…" : "Sign in"}
          </Button>

          <details className="mt-6 border-t border-white/10 pt-5 text-sm text-slate-400">
            <summary className="cursor-pointer font-medium text-slate-200">How do I get a token? (one time, 2 minutes)</summary>
            <ol className="mt-3 list-decimal space-y-2 pl-5 leading-6">
              <li>
                Open{" "}
                <a className="text-brand-300 underline" href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noreferrer">
                  GitHub → New fine-grained token
                </a>{" "}
                (sign in to GitHub if asked).
              </li>
              <li>Token name: <b>Portfolio admin</b>. Expiration: pick a date, e.g. 1 year.</li>
              <li>Repository access: <b>Only select repositories</b> → choose <b>{repo}</b>.</li>
              <li>Permissions → Repository permissions: <b>Contents: Read and write</b>, and <b>Actions: Read-only</b>.</li>
              <li>Click <b>Generate token</b>, copy it, and paste it above.</li>
            </ol>
            <p className="mt-3 text-xs text-slate-500">Keep the token private. It only works on your portfolio repository.</p>
          </details>

          <Link to="/" className="mt-6 inline-block text-xs text-slate-500 hover:text-brand-300">← Back to the website</Link>
        </div>
      </form>
    </div>
  );
}

function DeployBadge({ deploy }) {
  if (!deploy) return null;
  const map = {
    saving: { icon: <FiLoader className="animate-spin" />, text: "Saving…", tone: "text-slate-300" },
    deploying: { icon: <FiLoader className="animate-spin" />, text: "Saved. Updating the website…", tone: "text-gold-300" },
    live: { icon: <FiCheckCircle />, text: "Live on your website", tone: "text-brand-300" },
    unknown: { icon: <FiCheckCircle />, text: "Saved. The website updates in about a minute.", tone: "text-brand-300" },
    failed: { icon: <FiAlertTriangle />, text: deploy.message || "Something went wrong", tone: "text-red-300" },
  };
  const item = map[deploy.state];
  return (
    <span className={`flex items-center gap-2 text-xs ${item.tone}`}>
      {item.icon} {item.text}
      {deploy.url && (
        <a href={deploy.url} target="_blank" rel="noreferrer" className="underline">
          details
        </a>
      )}
    </span>
  );
}

function Editor({ client, onLogout }) {
  const [site, setSite] = useState(null);
  const [projects, setProjects] = useState(null);
  const [saved, setSaved] = useState({ site: "", projects: "" });
  const [tab, setTab] = useState("projects");
  const [error, setError] = useState("");
  const [deploy, setDeploy] = useState(null);
  const uploads = useRef(new Map());
  const [, forceRender] = useState(0);

  const load = useCallback(async () => {
    setError("");
    setSite(null);
    try {
      const [siteData, projectData] = await Promise.all([client.readJson(SITE_JSON), client.readJson(PROJECTS_JSON)]);
      setSite(siteData);
      setProjects(projectData.map((project) => ({ ...project, _key: newKey() })));
      setSaved({ site: toJson(siteData), projects: toJson(projectData) });
    } catch (loadError) {
      setError(`Could not load your content: ${loadError.message}`);
    }
  }, [client]);

  useEffect(() => {
    load();
  }, [load]);

  const siteJson = site ? toJson(site) : "";
  const projectsJson = projects ? toJson(stripKeys(projects)) : "";
  const dirty = Boolean(site) && (siteJson !== saved.site || projectsJson !== saved.projects);

  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (event) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const media = useMemo(
    () => ({
      resolve: (path) => uploads.current.get(path)?.dataUrl || asset(path),
      upload: async (file, folder, { maxSize } = {}) => {
        const image = await imageToWebp(file, maxSize || 1600);
        const path = `${folder}/${uniqueName("img")}.${image.extension}`;
        uploads.current.set(path, image);
        forceRender((n) => n + 1);
        return path;
      },
      uploadFile: async (file, folder) => {
        if (file.size > 20 * 1024 * 1024) throw new Error("Please use a file smaller than 20 MB.");
        const data = await fileToBase64(file);
        const extension = (file.name.split(".").pop() || "bin").toLowerCase();
        const path = `${folder}/${uniqueName("file")}.${extension}`;
        uploads.current.set(path, data);
        return path;
      },
    }),
    [],
  );

  const publish = async () => {
    const problems = [];
    const slugs = new Set();
    projects.forEach((project) => {
      if (!project.title.trim()) problems.push("A project has no title.");
      if (!project.slug) problems.push(`“${project.title}” has no short id.`);
      if (slugs.has(project.slug)) problems.push(`Two projects use the id “${project.slug}”.`);
      slugs.add(project.slug);
    });
    if (!site.profile.name?.trim()) problems.push("Your name is empty.");
    if (problems.length) {
      setDeploy({ state: "failed", message: problems[0] });
      return;
    }

    setDeploy({ state: "saving" });
    try {
      const allText = siteJson + projectsJson;
      const files = [];
      for (const [path, data] of uploads.current) {
        if (allText.includes(`"${path}"`)) files.push({ path: `public/${path}`, base64: data.base64 });
      }
      if (siteJson !== saved.site) files.push({ path: SITE_JSON, text: siteJson });
      if (projectsJson !== saved.projects) files.push({ path: PROJECTS_JSON, text: projectsJson });

      const sha = await client.commit(files, "Update portfolio content from the admin panel");
      setSaved({ site: siteJson, projects: projectsJson });
      setDeploy({ state: "deploying" });

      const started = Date.now();
      const poll = async () => {
        try {
          const run = await client.deployStatus(sha);
          if (run?.status === "completed") {
            setDeploy(
              run.conclusion === "success"
                ? { state: "live" }
                : { state: "failed", message: "The website update failed.", url: run.html_url },
            );
            return;
          }
        } catch (pollError) {
          if (pollError.status === 403 || pollError.status === 404) {
            setDeploy({ state: "unknown" });
            return;
          }
        }
        if (Date.now() - started < 6 * 60 * 1000) window.setTimeout(poll, 6000);
        else setDeploy({ state: "unknown" });
      };
      window.setTimeout(poll, 8000);
    } catch (saveError) {
      setDeploy({ state: "failed", message: `Could not save: ${saveError.message}` });
    }
  };

  const discard = () => {
    if (window.confirm("Throw away all changes since your last publish?")) load();
  };

  const setProfileSection = (key) => (value) => setSite({ ...site, [key]: value });

  return (
    <MediaContext.Provider value={media}>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-950/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="cut-corners-sm grid h-9 w-9 place-items-center bg-brand-400 font-display text-sm font-bold text-ink-950">
              {site?.profile?.initials || "IQ"}
            </span>
            <div className="leading-tight">
              <p className="font-display text-sm font-bold uppercase tracking-[0.14em] text-white">Portfolio admin</p>
              <DeployBadge deploy={deploy} />
              {!deploy && <p className="text-xs text-slate-500">{dirty ? "You have unpublished changes" : "Everything is published"}</p>}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a href="./#/" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 px-3 py-2 text-xs text-slate-400 hover:text-brand-300">
              <FiExternalLink /> View site
            </a>
            <Button onClick={discard} disabled={!dirty}>
              <FiRotateCcw /> Discard
            </Button>
            <Button variant="primary" onClick={publish} disabled={!dirty || deploy?.state === "saving"}>
              <FiUploadCloud /> Publish
            </Button>
            <Button onClick={onLogout} aria-label="Sign out">
              <FiLogOut />
            </Button>
          </div>
        </div>
        <nav className="mx-auto flex max-w-[1400px] gap-1 overflow-x-auto px-4">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`shrink-0 border-b-2 px-4 py-3 font-display text-xs font-semibold uppercase tracking-[0.16em] transition ${
                tab === item.id ? "border-brand-400 text-brand-300" : "border-transparent text-slate-500 hover:text-slate-200"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-[1400px] px-4 py-8">
        {error && (
          <div className="mb-6 flex items-center justify-between gap-4 border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-200">
            {error}
            <Button onClick={load}>Try again</Button>
          </div>
        )}
        {!site && !error && (
          <div className="grid place-items-center py-24 text-slate-500">
            <FiLoader className="animate-spin text-2xl" />
          </div>
        )}
        {site && tab === "projects" && <ProjectsEditor projects={projects} onChange={setProjects} />}
        {site && tab === "profile" && <ProfileEditor profile={site.profile} onChange={setProfileSection("profile")} />}
        {site && tab === "abilities" && <AbilitiesEditor focusAreas={site.focusAreas} onChange={setProfileSection("focusAreas")} />}
        {site && tab === "skills" && <SkillsEditor skillGroups={site.skillGroups} onChange={setProfileSection("skillGroups")} />}
        {site && tab === "experience" && <ExperienceEditor experience={site.experience} onChange={setProfileSection("experience")} />}
      </main>
    </MediaContext.Provider>
  );
}

function AdminApp() {
  const [client, setClient] = useState(() => {
    const token = readToken();
    return token ? new GitHubClient(token) : null;
  });

  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    const title = document.title;
    document.title = "Admin · Portfolio";
    return () => {
      meta.remove();
      document.title = title;
    };
  }, []);

  const logout = () => {
    sessionStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(TOKEN_KEY);
    setClient(null);
  };

  return (
    <div className="relative min-h-screen bg-ink-950 text-slate-100">
      <div className="grid-background pointer-events-none fixed inset-0" aria-hidden="true" />
      <div className="relative">{client ? <Editor client={client} onLogout={logout} /> : <Login onLogin={setClient} />}</div>
    </div>
  );
}

export default AdminApp;
