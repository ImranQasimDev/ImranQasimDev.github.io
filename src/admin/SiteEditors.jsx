import { Field, ImageField, LinesInput, ListEditor, Panel, TagsInput, TextArea, TextInput, Toggle, inputClass, useMedia } from "./fields";
import { FiFileText, FiUpload, FiX } from "react-icons/fi";
import { useRef, useState } from "react";

const SKILL_ICONS = ["unity", "code", "git", "github", "package", "layers", "animation", "activity", "firebase", "cloud", "database", "bell", "android", "cpu", "server", "analytics"];
const FOCUS_ICONS = ["gamepad", "mobile", "cloud", "server"];

function Select({ label, value, options, onChange }) {
  return (
    <Field label={label}>
      <select className={inputClass} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </Field>
  );
}

function ResumeField({ value, onChange }) {
  const { uploadFile, resolve } = useMedia();
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  return (
    <Field label="Resume / CV (PDF)" hint="Shows a Resume button on the home screen. Leave empty to hide it.">
      <div className="flex flex-wrap items-center gap-2">
        {value ? (
          <a href={resolve(value)} target="_blank" rel="noreferrer" className="flex items-center gap-2 border border-white/10 px-3 py-2 text-sm text-brand-300">
            <FiFileText /> {value.split("/").pop()}
          </a>
        ) : (
          <span className="text-sm text-slate-600">No resume uploaded</span>
        )}
        <button type="button" onClick={() => inputRef.current?.click()} className="flex items-center gap-2 border border-white/10 px-3 py-2 text-sm text-slate-300 hover:text-brand-300">
          <FiUpload /> {busy ? "Uploading…" : "Upload PDF"}
        </button>
        {value && (
          <button type="button" onClick={() => onChange("")} className="flex items-center gap-1 px-2 py-2 text-sm text-slate-500 hover:text-red-300">
            <FiX /> Remove
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf"
        className="hidden"
        onChange={async (event) => {
          const file = event.target.files[0];
          event.target.value = "";
          if (!file) return;
          setBusy(true);
          setError("");
          try {
            onChange(await uploadFile(file, "files", "resume.pdf"));
          } catch (uploadError) {
            setError(uploadError.message);
          }
          setBusy(false);
        }}
      />
      {error && <span className="mt-1 block text-xs text-red-300">{error}</span>}
    </Field>
  );
}

export function ProfileEditor({ profile, onChange }) {
  const set = (key) => (value) => onChange({ ...profile, [key]: value });

  return (
    <div className="space-y-6">
      <Panel title="Identity" description="Your name, title and photo.">
        <div className="grid gap-5 lg:grid-cols-[220px_1fr]">
          <ImageField label="Profile photo" value={profile.avatar} onChange={set("avatar")} folder="images" aspect="aspect-square" fit="object-cover" maxSize={800} />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextInput label="Full name" value={profile.name} onChange={set("name")} />
            <TextInput label="Initials (logo)" value={profile.initials} onChange={set("initials")} maxLength={3} />
            <TextInput label="Job title" value={profile.role} onChange={set("role")} className="sm:col-span-2" />
            <TextInput label="Tagline" value={profile.tagline} onChange={set("tagline")} className="sm:col-span-2" />
            <div className="sm:col-span-2">
              <Toggle label="Show “open to work” badge" checked={Boolean(profile.availableForWork)} onChange={set("availableForWork")} />
            </div>
          </div>
        </div>
      </Panel>

      <Panel title="Home screen" description="The typing text, the player card and the stats.">
        <div className="grid gap-4 sm:grid-cols-2">
          <LinesInput label="“I build …” typing words" value={profile.heroRoles} onChange={set("heroRoles")} rows={6} />
          <div className="space-y-4">
            <TextInput label="Started in Unity (year)" type="number" value={profile.careerStartYear} onChange={(value) => set("careerStartYear")(Number(value))} hint="Used for “Years in Unity”." />
            <TextInput label="Number of studios" type="number" value={profile.studios} onChange={(value) => set("studios")(Number(value))} hint="0 hides this stat." />
          </div>
        </div>
        <div className="mt-5">
          <p className="mb-3 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">Player card rows (up to 4)</p>
          <ListEditor
            items={profile.playerCard}
            onChange={set("playerCard")}
            createItem={() => ({ label: "", value: "" })}
            addLabel="Add row"
            itemTitle={(row) => row.label}
            renderItem={(row, update) => (
              <div className="grid gap-3 sm:grid-cols-2">
                <TextInput label="Label" value={row.label} onChange={(label) => update({ label })} />
                <TextInput label="Value" value={row.value} onChange={(value) => update({ value })} />
              </div>
            )}
          />
        </div>
      </Panel>

      <Panel title="About" description="Shown in the Character Profile section.">
        <div className="grid gap-4">
          <TextArea label="About me" value={profile.about} onChange={set("about")} rows={7} />
          <TextArea label="Short description" value={profile.description} onChange={set("description")} rows={3} hint="Used for search engines and link previews." />
          <TagsInput label="Traits (chips)" value={profile.traits} onChange={set("traits")} />
        </div>
      </Panel>

      <Panel title="Contact" description="Everything here is visible to visitors.">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextInput label="Email" type="email" value={profile.email} onChange={set("email")} />
          <TextInput label="Phone / WhatsApp" value={profile.phone} onChange={set("phone")} hint="Include the country code, e.g. +92 300 1234567. Leave empty to hide." />
          <TextInput label="GitHub URL" value={profile.github} onChange={set("github")} />
          <TextInput label="LinkedIn URL" value={profile.linkedin} onChange={set("linkedin")} />
          <TextInput label="Location" value={profile.location} onChange={set("location")} className="sm:col-span-2" />
          <div className="sm:col-span-2">
            <ResumeField value={profile.resume} onChange={set("resume")} />
          </div>
        </div>
      </Panel>
    </div>
  );
}

export function AbilitiesEditor({ focusAreas, onChange }) {
  return (
    <Panel title="Abilities" description="The Q / W / E / R cards in the About section. Four look best.">
      <ListEditor
        items={focusAreas}
        onChange={onChange}
        createItem={() => ({ title: "", description: "", icon: "gamepad" })}
        addLabel="Add ability"
        itemTitle={(item) => item.title}
        renderItem={(item, update) => (
          <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
            <TextInput label="Title" value={item.title} onChange={(title) => update({ title })} />
            <Select label="Icon" value={item.icon} options={FOCUS_ICONS} onChange={(icon) => update({ icon })} />
            <TextArea label="Description" value={item.description} onChange={(description) => update({ description })} rows={3} className="sm:col-span-2" />
          </div>
        )}
      />
    </Panel>
  );
}

export function SkillsEditor({ skillGroups, onChange }) {
  return (
    <Panel title="Skills" description="Groups of skills in the Inventory section.">
      <ListEditor
        items={skillGroups}
        onChange={onChange}
        createItem={() => ({ category: "", description: "", skills: [] })}
        addLabel="Add skill group"
        itemTitle={(group) => group.category}
        renderItem={(group, update) => (
          <div className="space-y-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <TextInput label="Group name" value={group.category} onChange={(category) => update({ category })} />
              <TextInput label="Description" value={group.description} onChange={(description) => update({ description })} />
            </div>
            <ListEditor
              items={group.skills}
              onChange={(skills) => update({ skills })}
              createItem={() => ({ name: "", icon: "code" })}
              addLabel="Add skill"
              itemTitle={(skill) => skill.name}
              renderItem={(skill, updateSkill) => (
                <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
                  <TextInput label="Skill" value={skill.name} onChange={(name) => updateSkill({ name })} />
                  <Select label="Icon" value={skill.icon} options={SKILL_ICONS} onChange={(icon) => updateSkill({ icon })} />
                </div>
              )}
            />
          </div>
        )}
      />
    </Panel>
  );
}

export function ExperienceEditor({ experience, onChange }) {
  return (
    <Panel title="Experience" description="Jobs and education in the Quest Log. The first one is shown as your latest.">
      <ListEditor
        items={experience}
        onChange={onChange}
        createItem={() => ({ period: "", role: "", company: "", description: "", highlights: [] })}
        addLabel="Add experience"
        itemTitle={(item) => `${item.role}${item.company ? ` · ${item.company}` : ""}`}
        renderItem={(item, update, index) => (
          <div key={index} className="grid gap-3 sm:grid-cols-2">
            <TextInput label="Role / degree" value={item.role} onChange={(role) => update({ role })} />
            <TextInput label="Company / school" value={item.company} onChange={(company) => update({ company })} />
            <TextInput label="Period" value={item.period} onChange={(period) => update({ period })} hint="e.g. Apr 2022 — Present" />
            <div />
            <TextArea label="Description" value={item.description} onChange={(description) => update({ description })} rows={3} className="sm:col-span-2" />
            <LinesInput label="Achievements" value={item.highlights} onChange={(highlights) => update({ highlights })} rows={5} className="sm:col-span-2" hint="One per line. Leave empty for education." />
          </div>
        )}
      />
    </Panel>
  );
}
