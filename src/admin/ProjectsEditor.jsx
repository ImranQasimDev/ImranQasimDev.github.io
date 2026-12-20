import { useMemo, useState } from "react";
import { FiArrowDown, FiArrowUp, FiCopy, FiEyeOff, FiPlus, FiSearch, FiStar, FiTrash2 } from "react-icons/fi";

import { Button, Field, GalleryField, IconButton, ImageField, LinesInput, ListEditor, Panel, TagsInput, TextArea, TextInput, Toggle, inputClass, useMedia } from "./fields";
import { parseVideoLink, slugify } from "./media";

const CATEGORIES = [
  "Action", "Action Adventure", "Action RPG", "Adventure", "App", "AR", "Arcade", "Board Game", "Card Game", "Casual",
  "Educational", "Endless Runner", "Horror", "Idle Tycoon", "Kids", "Match-3", "Music", "Platformer", "Puzzle",
  "Shooter", "Simulation", "Social", "Sports", "Trivia", "VR", "Word Game",
];

export const newKey = () => Math.random().toString(36).slice(2, 10);

export function emptyProject(slug) {
  return {
    _key: newKey(),
    title: "",
    slug,
    category: "Casual",
    featured: false,
    published: true,
    coverImage: "",
    screenshots: [],
    appIcon: "",
    summary: "",
    description: "",
    features: [],
    technologies: ["Unity", "C#"],
    playStore: "",
    videos: [],
  };
}

function VideoItem({ video, update, folder }) {
  const [link, setLink] = useState(video.embed || "");
  const parsed = parseVideoLink(link);

  return (
    <div className="grid gap-3 lg:grid-cols-[1fr_260px]">
      <div className="space-y-3">
        <TextInput label="Video title" value={video.title} onChange={(title) => update({ title })} />
        <Field label="Video link" hint="Paste a Google Drive or YouTube link. Drive files must be shared as “Anyone with the link”.">
          <input
            className={inputClass}
            value={link}
            placeholder="https://drive.google.com/file/d/…"
            onChange={(event) => {
              setLink(event.target.value);
              const result = parseVideoLink(event.target.value);
              if (result) update({ embed: result.embed, thumbnail: video.thumbnail || result.thumbnail });
            }}
          />
        </Field>
        {link && !parsed && <p className="text-xs text-red-300">This does not look like a Drive or YouTube link.</p>}
        {parsed && <p className="truncate text-xs text-slate-600">Embeds as: {parsed.embed}</p>}
      </div>
      <ImageField label="Thumbnail" value={video.thumbnail} onChange={(thumbnail) => update({ thumbnail })} folder={folder} hint="Filled in automatically. Upload one to replace it." />
    </div>
  );
}

function ProjectForm({ project, onChange, onDelete, onDuplicate, slugTaken }) {
  const set = (key) => (value) => onChange({ ...project, [key]: value });
  const folder = `projects/${project.slug || "new"}`;

  return (
    <div className="space-y-6">
      <Panel
        title={project.title || "Untitled project"}
        description="Changes are kept here until you press Publish."
        actions={
          <div className="flex gap-2">
            <Button onClick={onDuplicate}>
              <FiCopy /> Duplicate
            </Button>
            <Button variant="danger" onClick={onDelete}>
              <FiTrash2 /> Delete
            </Button>
          </div>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="Title" value={project.title} onChange={set("title")} />
          <TextInput
            label="Short id (slug)"
            value={project.slug}
            onChange={(value) => set("slug")(slugify(value))}
            hint={slugTaken ? "Another project already uses this id." : "Used in the image folder name. Letters, numbers and dashes."}
          />
          <Field label="Category">
            <input className={inputClass} list="admin-categories" value={project.category} onChange={(event) => set("category")(event.target.value)} />
            <datalist id="admin-categories">
              {CATEGORIES.map((category) => (
                <option key={category} value={category} />
              ))}
            </datalist>
          </Field>
          <TextInput label="Google Play link" value={project.playStore} onChange={set("playStore")} placeholder="https://play.google.com/store/apps/details?id=…" />
          <div className="flex flex-wrap gap-6 sm:col-span-2">
            <Toggle label="Show on the website" checked={project.published !== false} onChange={set("published")} />
            <Toggle label="Featured" checked={Boolean(project.featured)} onChange={set("featured")} />
          </div>
        </div>
      </Panel>

      <Panel title="Text">
        <div className="grid gap-4">
          <TextArea label="Summary (card text)" value={project.summary} onChange={set("summary")} rows={2} />
          <TextInput label="My role" value={project.role} onChange={set("role")} placeholder="Unity developer: gameplay, UI…" />
          <TextArea label="Full description" value={project.description} onChange={set("description")} rows={5} />
          <div className="grid gap-4 sm:grid-cols-2">
            <LinesInput label="Key features" value={project.features} onChange={set("features")} rows={6} />
            <TagsInput label="Technologies" value={project.technologies} onChange={set("technologies")} />
            <TagsInput label="Platforms" value={project.platforms} onChange={set("platforms")} />
          </div>
        </div>
      </Panel>

      <Panel title="Images" description="Images are resized and converted to WebP automatically.">
        <div className="grid gap-5 sm:grid-cols-[160px_1fr]">
          <ImageField label="App icon" value={project.appIcon} onChange={set("appIcon")} folder={folder} aspect="aspect-square" maxSize={512} />
          <ImageField label="Cover image" value={project.coverImage} onChange={set("coverImage")} folder={folder} />
        </div>
        <div className="mt-5">
          <GalleryField label="Screenshots" value={project.screenshots} onChange={set("screenshots")} folder={folder} />
        </div>
      </Panel>

      <Panel title="Gameplay videos">
        <ListEditor
          items={project.videos}
          onChange={set("videos")}
          createItem={() => ({ title: "Gameplay", embed: "", thumbnail: "" })}
          addLabel="Add video"
          itemTitle={(video) => video.title}
          renderItem={(video, update, index) => <VideoItem key={`${index}-${video.embed}`} video={video} update={update} folder={folder} />}
        />
      </Panel>
    </div>
  );
}

function ProjectsEditor({ projects, onChange }) {
  const { resolve } = useMedia();
  const [selected, setSelected] = useState(projects[0]?._key || null);
  const [query, setQuery] = useState("");

  const index = projects.findIndex((project) => project._key === selected);
  const current = index >= 0 ? projects[index] : null;

  const visible = useMemo(() => {
    const term = query.trim().toLowerCase();
    return projects
      .map((project, position) => ({ project, position }))
      .filter(({ project }) => !term || `${project.title} ${project.category}`.toLowerCase().includes(term));
  }, [projects, query]);

  const newSlug = (base) => {
    let slug = base || "new-project";
    let n = 2;
    while (projects.some((project) => project.slug === slug)) slug = `${base || "new-project"}-${n++}`;
    return slug;
  };

  const add = () => {
    const project = emptyProject(newSlug("new-project"));
    onChange([project, ...projects]);
    setSelected(project._key);
    setQuery("");
  };

  const move = (position, step) => {
    const next = [...projects];
    const [item] = next.splice(position, 1);
    next.splice(position + step, 0, item);
    onChange(next);
  };

  const update = (project) => {
    onChange(projects.map((item, i) => (i === index ? project : item)));
  };

  const remove = () => {
    if (!window.confirm(`Delete “${current.title || current.slug}”? You can undo this until you publish by reloading the page.`)) return;
    const next = projects.filter((_, i) => i !== index);
    onChange(next);
    setSelected(next[Math.min(index, next.length - 1)]?._key || null);
  };

  const duplicate = () => {
    const copy = { ...structuredClone(current), _key: newKey(), title: `${current.title} (copy)`, slug: newSlug(`${current.slug}-copy`) };
    const next = [...projects];
    next.splice(index + 1, 0, copy);
    onChange(next);
    setSelected(copy._key);
  };

  const slugTaken = current && projects.filter((project) => project.slug === current.slug).length > 1;

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <aside className="glass-panel cut-corners flex max-h-[calc(100vh-11rem)] flex-col p-4 lg:sticky lg:top-28">
        <div className="mb-3 flex items-center justify-between">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">{projects.length} projects</p>
          <Button variant="primary" onClick={add} className="px-3 py-2">
            <FiPlus /> New
          </Button>
        </div>
        <div className="relative mb-3">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-600" />
          <input className={`${inputClass} pl-9`} placeholder="Search projects" value={query} onChange={(event) => setQuery(event.target.value)} />
        </div>
        <p className="mb-2 text-[11px] text-slate-600">The order here is the order on the website.</p>
        <ul className="-mx-1 flex-1 space-y-1 overflow-y-auto px-1">
          {visible.map(({ project, position }) => (
            <li key={project._key}>
              <div
                className={`group flex items-center gap-2 border px-2 py-2 transition ${
                  project._key === selected ? "border-brand-400/60 bg-brand-400/10" : "border-transparent hover:bg-white/[0.04]"
                }`}
              >
                <button type="button" onClick={() => setSelected(project._key)} className="flex min-w-0 flex-1 items-center gap-2.5 text-left">
                  <span className="h-9 w-14 shrink-0 overflow-hidden bg-ink-950">
                    {(project.coverImage || project.appIcon) && (
                      <img src={resolve(project.coverImage || project.appIcon)} alt="" className="h-full w-full object-cover" loading="lazy" />
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-slate-200">{project.title || "Untitled"}</span>
                    <span className="flex items-center gap-1.5 text-[11px] text-slate-500">
                      {project.category}
                      {project.featured && <FiStar className="text-gold-400" />}
                      {project.published === false && <FiEyeOff className="text-red-300" title="Hidden" />}
                    </span>
                  </span>
                </button>
                {!query && (
                  <div className="flex flex-col opacity-0 transition group-hover:opacity-100">
                    <IconButton label="Move up" className="h-5 w-6 border-0" disabled={position === 0} onClick={() => move(position, -1)}>
                      <FiArrowUp />
                    </IconButton>
                    <IconButton label="Move down" className="h-5 w-6 border-0" disabled={position === projects.length - 1} onClick={() => move(position, 1)}>
                      <FiArrowDown />
                    </IconButton>
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </aside>

      <div>
        {current ? (
          <ProjectForm key={current._key} project={current} onChange={update} onDelete={remove} onDuplicate={duplicate} slugTaken={slugTaken} />
        ) : (
          <Panel title="No project selected" description="Pick a project on the left or create a new one." />
        )}
      </div>
    </div>
  );
}

export default ProjectsEditor;
