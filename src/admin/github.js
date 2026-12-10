/*
 * Minimal GitHub REST client used by the admin panel.
 * Every change is saved as one commit on the main branch; the GitHub Actions
 * workflow then rebuilds and redeploys the site.
 */

const API = "https://api.github.com";
const DEFAULT_OWNER = "ImranQasimDev";

export const SITE_JSON = "src/content/site.json";
export const PROJECTS_JSON = "src/content/projects.json";

export function detectRepo() {
  const host = window.location.hostname;
  const match = host.match(/^([a-z0-9-]+)\.github\.io$/i);
  const owner = match ? match[1] : DEFAULT_OWNER;
  return { owner, repo: `${owner}.github.io`, branch: "main" };
}

export class GitHubClient {
  constructor(token, repo = detectRepo()) {
    this.token = token;
    this.repo = repo;
  }

  get base() {
    return `${API}/repos/${this.repo.owner}/${this.repo.repo}`;
  }

  async request(path, options = {}) {
    const response = await fetch(path.startsWith("http") ? path : `${this.base}${path}`, {
      ...options,
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${this.token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...options.headers,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      let message = `${response.status} ${response.statusText}`;
      try {
        const data = await response.json();
        if (data.message) message = data.message;
      } catch {
        /* keep status text */
      }
      const error = new Error(message);
      error.status = response.status;
      throw error;
    }

    if (response.status === 204) return null;
    const type = response.headers.get("content-type") || "";
    return type.includes("json") ? response.json() : response.text();
  }

  /* Checks the token can push to the repository. */
  async verify() {
    const data = await this.request("");
    if (!data.permissions?.push) {
      throw new Error("This token can read the repository but cannot save changes. Give it Contents: Read and write.");
    }
    return data;
  }

  async readJson(path) {
    const text = await this.request(`/contents/${path}?ref=${this.repo.branch}&t=${Date.now()}`, {
      headers: { Accept: "application/vnd.github.raw+json" },
    });
    return typeof text === "string" ? JSON.parse(text) : text;
  }

  /*
   * files: [{ path, text } | { path, base64 }]
   * Creates blobs, one tree and one commit, then moves the branch to it.
   */
  async commit(files, message) {
    const { branch } = this.repo;
    const ref = await this.request(`/git/ref/heads/${branch}`);
    const parentSha = ref.object.sha;
    const parent = await this.request(`/git/commits/${parentSha}`);

    const tree = [];
    for (const file of files) {
      const blob = await this.request("/git/blobs", {
        method: "POST",
        body: JSON.stringify(
          file.base64 !== undefined
            ? { content: file.base64, encoding: "base64" }
            : { content: file.text, encoding: "utf-8" },
        ),
      });
      tree.push({ path: file.path, mode: "100644", type: "blob", sha: blob.sha });
    }

    const newTree = await this.request("/git/trees", {
      method: "POST",
      body: JSON.stringify({ base_tree: parent.tree.sha, tree }),
    });

    const commit = await this.request("/git/commits", {
      method: "POST",
      body: JSON.stringify({ message, tree: newTree.sha, parents: [parentSha] }),
    });

    await this.request(`/git/refs/heads/${branch}`, {
      method: "PATCH",
      body: JSON.stringify({ sha: commit.sha }),
    });

    return commit.sha;
  }

  /* Latest deploy run for a commit, or null if it has not started yet. */
  async deployStatus(sha) {
    const data = await this.request(`/actions/runs?head_sha=${sha}&per_page=1`);
    return data.workflow_runs?.[0] || null;
  }
}
