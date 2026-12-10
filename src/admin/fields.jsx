import { createContext, useContext, useRef, useState } from "react";
import { FiArrowDown, FiArrowLeft, FiArrowRight, FiArrowUp, FiPlus, FiTrash2, FiUpload, FiX } from "react-icons/fi";

/* Gives fields access to pending uploads and URL resolving. */
export const MediaContext = createContext(null);
export const useMedia = () => useContext(MediaContext);

export const inputClass =
  "w-full border border-white/10 bg-ink-950/70 px-3.5 py-2.5 text-sm text-slate-100 outline-none transition placeholder:text-slate-600 focus:border-brand-400/70";

export function Field({ label, hint, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">{label}</span>
      {children}
      {hint && <span className="mt-1 block text-xs text-slate-600">{hint}</span>}
    </label>
  );
}

export function TextInput({ label, hint, value, onChange, className, ...props }) {
  return (
    <Field label={label} hint={hint} className={className}>
      <input className={inputClass} value={value ?? ""} onChange={(event) => onChange(event.target.value)} {...props} />
    </Field>
  );
}

export function TextArea({ label, hint, value, onChange, rows = 4, className }) {
  return (
    <Field label={label} hint={hint} className={className}>
      <textarea className={`${inputClass} resize-y leading-6`} rows={rows} value={value ?? ""} onChange={(event) => onChange(event.target.value)} />
    </Field>
  );
}

/* One item per line. */
const parseLines = (text) => text.split("\n").map((line) => line.trim()).filter(Boolean);
const parseTags = (text) => text.split(",").map((item) => item.trim()).filter(Boolean);
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b || []);

export function LinesInput({ label, hint = "One per line.", value, onChange, rows = 4, className }) {
  const [text, setText] = useState((value || []).join("\n"));
  // Re-sync when the list changes from outside (reorder, delete, load).
  if (!same(parseLines(text), value)) setText((value || []).join("\n"));
  return (
    <Field label={label} hint={hint} className={className}>
      <textarea
        className={`${inputClass} resize-y leading-6`}
        rows={rows}
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          onChange(parseLines(event.target.value));
        }}
      />
    </Field>
  );
}

/* Comma separated. */
export function TagsInput({ label, hint = "Separate with commas.", value, onChange, className }) {
  const [text, setText] = useState((value || []).join(", "));
  if (!same(parseTags(text), value)) setText((value || []).join(", "));
  return (
    <Field label={label} hint={hint} className={className}>
      <input
        className={inputClass}
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          onChange(parseTags(event.target.value));
        }}
      />
    </Field>
  );
}

export function Toggle({ label, checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex items-center gap-3 text-left"
      aria-pressed={checked}
    >
      <span className={`relative h-6 w-11 shrink-0 border transition ${checked ? "border-brand-400 bg-brand-400/25" : "border-white/15 bg-white/5"}`}>
        <span className={`absolute top-0.5 h-4 w-4 transition-all ${checked ? "left-[22px] bg-brand-400" : "left-0.5 bg-slate-500"}`} />
      </span>
      <span className="text-sm text-slate-300">{label}</span>
    </button>
  );
}

export function Button({ children, variant = "ghost", className = "", ...props }) {
  const styles = {
    primary: "bg-brand-400 text-ink-950 hover:bg-white disabled:bg-slate-700 disabled:text-slate-400",
    ghost: "border border-white/12 bg-white/[0.04] text-slate-200 hover:border-brand-400/60 hover:text-brand-300",
    danger: "border border-red-400/30 bg-red-500/10 text-red-300 hover:bg-red-500/20",
  };
  return (
    <button
      type="button"
      className={`cut-corners-sm inline-flex items-center justify-center gap-2 px-4 py-2.5 font-display text-xs font-bold uppercase tracking-[0.16em] transition disabled:cursor-not-allowed ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function IconButton({ label, children, className = "", ...props }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`grid h-8 w-8 place-items-center border border-white/10 bg-ink-950/80 text-slate-300 transition hover:border-brand-400/60 hover:text-brand-300 disabled:opacity-30 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

function useUploader(folder, options) {
  const { upload } = useMedia();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const run = async (files) => {
    setBusy(true);
    setError("");
    const paths = [];
    try {
      for (const file of files) paths.push(await upload(file, folder, options));
    } catch (uploadError) {
      setError(uploadError.message);
    }
    setBusy(false);
    return paths;
  };

  return { run, busy, error };
}

/* Single image with upload / replace / remove. */
export function ImageField({ label, hint, value, onChange, folder, aspect = "aspect-video", fit = "object-contain", maxSize }) {
  const { resolve } = useMedia();
  const inputRef = useRef(null);
  const { run, busy, error } = useUploader(folder, { maxSize });

  return (
    <Field label={label} hint={hint}>
      <div className={`relative ${aspect} overflow-hidden border border-dashed border-white/15 bg-ink-950/60`}>
        {value ? (
          <img src={resolve(value)} alt="" className={`h-full w-full ${fit}`} />
        ) : (
          <div className="grid h-full place-items-center text-xs text-slate-600">No image</div>
        )}
        <div className="absolute bottom-2 right-2 flex gap-1.5">
          <IconButton label="Upload image" onClick={() => inputRef.current?.click()} disabled={busy}>
            <FiUpload />
          </IconButton>
          {value && (
            <IconButton label="Remove image" onClick={() => onChange("")}>
              <FiX />
            </IconButton>
          )}
        </div>
        {busy && <div className="absolute inset-0 grid place-items-center bg-ink-950/70 text-xs text-brand-300">Processing…</div>}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={async (event) => {
          const [path] = await run([...event.target.files]);
          if (path) onChange(path);
          event.target.value = "";
        }}
      />
      {error && <span className="mt-1 block text-xs text-red-300">{error}</span>}
    </Field>
  );
}

/* Several images that can be reordered. */
export function GalleryField({ label, hint, value = [], onChange, folder }) {
  const { resolve } = useMedia();
  const inputRef = useRef(null);
  const { run, busy, error } = useUploader(folder, {});

  const move = (index, step) => {
    const next = [...value];
    const [item] = next.splice(index, 1);
    next.splice(index + step, 0, item);
    onChange(next);
  };

  return (
    <Field label={label} hint={hint}>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {value.map((path, index) => (
          <div key={`${path}-${index}`} className="group relative aspect-video overflow-hidden border border-white/10 bg-ink-950/60">
            <img src={resolve(path)} alt="" className="h-full w-full object-contain" />
            <div className="absolute inset-x-1.5 bottom-1.5 flex justify-between opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
              <div className="flex gap-1">
                <IconButton label="Move left" disabled={index === 0} onClick={() => move(index, -1)}>
                  <FiArrowLeft />
                </IconButton>
                <IconButton label="Move right" disabled={index === value.length - 1} onClick={() => move(index, 1)}>
                  <FiArrowRight />
                </IconButton>
              </div>
              <IconButton label="Remove" onClick={() => onChange(value.filter((_, i) => i !== index))}>
                <FiTrash2 />
              </IconButton>
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          className="grid aspect-video place-items-center border border-dashed border-white/15 text-xs text-slate-500 transition hover:border-brand-400/60 hover:text-brand-300"
        >
          <span className="flex flex-col items-center gap-1">
            <FiPlus className="text-lg" />
            {busy ? "Processing…" : "Add images"}
          </span>
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={async (event) => {
          const paths = await run([...event.target.files]);
          if (paths.length) onChange([...value, ...paths]);
          event.target.value = "";
        }}
      />
      {error && <span className="mt-1 block text-xs text-red-300">{error}</span>}
    </Field>
  );
}

/* Generic list of objects with add / remove / reorder. */
export function ListEditor({ items = [], onChange, renderItem, createItem, addLabel = "Add", itemTitle }) {
  const update = (index, patch) => onChange(items.map((item, i) => (i === index ? { ...item, ...patch } : item)));
  const move = (index, step) => {
    const next = [...items];
    const [item] = next.splice(index, 1);
    next.splice(index + step, 0, item);
    onChange(next);
  };

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div key={index} className="border border-white/10 bg-white/[0.02] p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="truncate font-display text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              {index + 1}. {itemTitle?.(item) || "Item"}
            </p>
            <div className="flex shrink-0 gap-1">
              <IconButton label="Move up" disabled={index === 0} onClick={() => move(index, -1)}>
                <FiArrowUp />
              </IconButton>
              <IconButton label="Move down" disabled={index === items.length - 1} onClick={() => move(index, 1)}>
                <FiArrowDown />
              </IconButton>
              <IconButton label="Remove" onClick={() => onChange(items.filter((_, i) => i !== index))}>
                <FiTrash2 />
              </IconButton>
            </div>
          </div>
          {renderItem(item, (patch) => update(index, patch), index)}
        </div>
      ))}
      <Button onClick={() => onChange([...items, createItem()])}>
        <FiPlus /> {addLabel}
      </Button>
    </div>
  );
}

export function Panel({ title, description, children, actions }) {
  return (
    <section className="glass-panel cut-corners p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-bold uppercase tracking-wide text-white">{title}</h2>
          {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
        </div>
        {actions}
      </div>
      {children}
    </section>
  );
}
