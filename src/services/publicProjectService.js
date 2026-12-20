import { projects as staticProjects } from "../data/portfolioData";

function normalizeString(value) {
  return typeof value === "string"
    ? value.trim()
    : "";
}

function normalizeStringArray(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map(normalizeString)
    .filter(Boolean);
}

function normalizeMediaAsset(asset) {
  if (!asset) {
    return null;
  }

  if (typeof asset === "string") {
    const url =
      normalizeString(asset);

    return url
      ? {
          url,
          publicId: "",
        }
      : null;
  }

  const url =
    normalizeString(asset.url);

  if (!url) {
    return null;
  }

  return {
    ...asset,
    url,

    publicId:
      normalizeString(
        asset.publicId,
      ),
  };
}

function normalizeScreenshots(value) {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .map(normalizeMediaAsset)
    .filter(Boolean);
}

function getTimestampMilliseconds(
  timestamp,
) {
  if (
    timestamp &&
    typeof timestamp.toMillis ===
      "function"
  ) {
    return timestamp.toMillis();
  }

  return 0;
}

function normalizeProject(
  projectDocument,
) {
  const data = projectDocument;

  const numericOrder = Number(
    data.order,
  );

  return {
    id: projectDocument.slug || projectDocument.title,

    title:
      normalizeString(data.title) ||
      "Untitled Project",

    category:
      normalizeString(
        data.category,
      ) || "Unity Game",

    summary: normalizeString(
      data.summary,
    ),

    description: normalizeString(
      data.description,
    ),

    role: normalizeString(
      data.role,
    ),

    responsibilities:
      normalizeStringArray(
        data.responsibilities,
      ),

    features:
      normalizeStringArray(
        data.features,
      ),

    technologies:
      normalizeStringArray(
        data.technologies,
      ),

    platforms:
      normalizeStringArray(
        data.platforms,
      ),

    coverImage:
      normalizeMediaAsset(
        data.coverImage,
      ),

    screenshots:
      normalizeScreenshots(
        data.screenshots,
      ),

    github: normalizeString(
      data.github,
    ),

    live: normalizeString(
      data.live,
    ),

    video: normalizeString(
      data.video,
    ),

    playStore: normalizeString(
      data.playStore,
    ),

    appIcon: normalizeString(
      data.appIcon,
    ),

    videos: Array.isArray(data.videos)
      ? data.videos.filter(
          (video) => video && video.embed,
        )
      : [],

    published: data.published !== false,

    featured: Boolean(
      data.featured,
    ),

    order: Number.isFinite(
      numericOrder,
    )
      ? numericOrder
      : 0,

    icon:
      normalizeString(data.icon) ||
      "package",

    visualStyle:
      normalizeString(
        data.visualStyle,
      ) ||
      "from-cyan-500/20 to-violet-500/20",

    createdAtMilliseconds:
      getTimestampMilliseconds(
        data.createdAt,
      ),
  };
}

function sortProjects(
  firstProject,
  secondProject,
) {
  if (
    firstProject.order !==
    secondProject.order
  ) {
    return (
      firstProject.order -
      secondProject.order
    );
  }

  return (
    secondProject
      .createdAtMilliseconds -
    firstProject
      .createdAtMilliseconds
  );
}

export function getPublishedProjects() {
  return staticProjects
    .map((project, index) => ({
      order: index,
      ...project,
    }))
    .filter((project) => project.published !== false)
    .map(normalizeProject)
    .sort(sortProjects);
}
