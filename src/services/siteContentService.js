import {
  experience as fallbackExperience,
  focusAreas as fallbackFocusAreas,
  navigation as fallbackNavigation,
  profile as fallbackProfile,
  skillGroups as fallbackSkillGroups,
} from "../data/portfolioData";

function cleanText(value) {
  return typeof value === "string"
    ? value.trim()
    : "";
}

function cleanStringArray(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map((item) => cleanText(item))
    .filter(Boolean);
}

function normalizeWebUrl(value) {
  const url = cleanText(value);

  if (!url) {
    return "";
  }

  if (
    url.startsWith("/") ||
    /^https?:\/\//i.test(url)
  ) {
    return url;
  }

  if (url.startsWith("www.")) {
    return `https://${url}`;
  }

  return url;
}

function normalizeMediaAsset(asset) {
  if (!asset) {
    return null;
  }

  if (typeof asset === "string") {
    const url = cleanText(asset);

    if (!url) {
      return null;
    }

    return {
      url,
      publicId: "",
      width: null,
      height: null,
      format: "",
      bytes: 0,
      originalName: "",
      resourceType: "",
    };
  }

  const url = cleanText(asset.url);

  if (!url) {
    return null;
  }

  const width = Number(asset.width);
  const height = Number(
    asset.height,
  );

  const bytes = Number(asset.bytes);

  return {
    url,

    publicId: cleanText(
      asset.publicId,
    ),

    width: Number.isFinite(width)
      ? width
      : null,

    height: Number.isFinite(height)
      ? height
      : null,

    format: cleanText(
      asset.format,
    ),

    bytes: Number.isFinite(bytes)
      ? bytes
      : 0,

    originalName: cleanText(
      asset.originalName,
    ),

    resourceType: cleanText(
      asset.resourceType,
    ),
  };
}

function createFallbackNavigation() {
  if (!Array.isArray(fallbackNavigation)) {
    return [];
  }

  return fallbackNavigation
    .map((item) => ({
      label: cleanText(item.label),
      href: cleanText(item.href),
    }))
    .filter(
      (item) =>
        item.label && item.href,
    );
}

function createFallbackFocusAreas() {
  if (!Array.isArray(fallbackFocusAreas)) {
    return [];
  }

  return fallbackFocusAreas
    .map((item) => ({
      title: cleanText(item.title),

      description: cleanText(
        item.description,
      ),

      icon:
        cleanText(item.icon) ||
        "gamepad",
    }))
    .filter((item) => item.title);
}

function createFallbackSkillGroups() {
  if (!Array.isArray(fallbackSkillGroups)) {
    return [];
  }

  return fallbackSkillGroups
    .map((group) => ({
      category: cleanText(
        group.category,
      ),

      description: cleanText(
        group.description,
      ),

      skills: Array.isArray(
        group.skills,
      )
        ? group.skills
            .map((skill) => ({
              name: cleanText(
                skill.name,
              ),

              icon:
                cleanText(
                  skill.icon,
                ) || "code",
            }))
            .filter(
              (skill) => skill.name,
            )
        : [],
    }))
    .filter(
      (group) => group.category,
    );
}

function createFallbackExperience() {
  if (!Array.isArray(fallbackExperience)) {
    return [];
  }

  return fallbackExperience
    .map((item) => ({
      role: cleanText(item.role),

      company: cleanText(
        item.company,
      ),

      period: cleanText(
        item.period,
      ),

      description: cleanText(
        item.description,
      ),

      highlights:
        cleanStringArray(
          item.highlights,
        ),
    }))
    .filter((item) => item.role);
}

export const defaultSiteContent = {
  profile: {
    name:
      cleanText(
        fallbackProfile.name,
      ) || "Muhammad Imran Qasim",

    initials:
      cleanText(
        fallbackProfile.initials,
      ) || "IQ",

    role:
      cleanText(
        fallbackProfile.role,
      ) ||
      "Unity Game Developer",

    eyebrow: cleanText(
      fallbackProfile.eyebrow,
    ),

    tagline: cleanText(
      fallbackProfile.tagline,
    ),

    description: cleanText(
      fallbackProfile.description,
    ),

    about: cleanText(
      fallbackProfile.about,
    ),

    github: normalizeWebUrl(
      fallbackProfile.github,
    ),

    linkedin: normalizeWebUrl(
      fallbackProfile.linkedin,
    ),

    email: cleanText(
      fallbackProfile.email,
    ),

    phone: cleanText(
      fallbackProfile.phone,
    ),

    location: cleanText(
      fallbackProfile.location,
    ),

    resumeUrl: cleanText(
      fallbackProfile.resumeUrl,
    ),

    heroRoles: cleanStringArray(fallbackProfile.heroRoles),
    traits: cleanStringArray(fallbackProfile.traits),
    playerCard: Array.isArray(fallbackProfile.playerCard)
      ? fallbackProfile.playerCard.filter((row) => row && row.label && row.value)
      : [],
    careerStartYear: Number(fallbackProfile.careerStartYear) || 2021,
    studios: Number(fallbackProfile.studios) || 0,

    availableForWork: Boolean(
      fallbackProfile.availableForWork,
    ),

    avatar: fallbackProfile.avatar?.url ? { url: fallbackProfile.avatar.url } : null,
    resumeFile: null,
  },

  navigation:
    createFallbackNavigation(),

  focusAreas:
    createFallbackFocusAreas(),

  skillGroups:
    createFallbackSkillGroups(),

  experience:
    createFallbackExperience(),
};
