export interface ParsedUrl {
  provider: "github" | "gitlab" | "codeberg" | "sourcehut" | "bitbucket"
  username: string
}

export interface GitUser {
  login: string
  name: string | null
  avatarUrl: string
  bio: string | null
  location: string | null
  company: string | null
  blog: string | null
  publicRepos: number
  followers: number
  following: number
  createdAt: string
  htmlUrl: string
}

export interface GitRepo {
  id: number
  name: string
  fullName: string
  description: string | null
  htmlUrl: string
  stars: number
  forks: number
  language: string | null
  topics: string[]
  updatedAt: string
  fork: boolean
  archived: boolean
}

export interface WeeklyCommits {
  week: number
  total: number
}

export interface LanguageStat {
  name: string
  value: number
  color: string
}

export interface ProfileData {
  user: GitUser
  repos: GitRepo[]
  commitActivity: WeeklyCommits[]
  languageStats: LanguageStat[]
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572a5",
  Go: "#00add8",
  Rust: "#dea584",
  Java: "#b07219",
  "C++": "#f34b7d",
  C: "#555555",
  "C#": "#178600",
  Ruby: "#701516",
  PHP: "#4f5d95",
  Swift: "#f05138",
  Kotlin: "#a97bff",
  Dart: "#00b4ab",
  Scala: "#c22d40",
  Haskell: "#5e5086",
  Lua: "#000080",
  Shell: "#89e051",
  HTML: "#e34c26",
  CSS: "#563d7c",
  SCSS: "#c6538c",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  Astro: "#ff5d01",
  Markdown: "#083fa1",
  Dockerfile: "#384d54",
  Makefile: "#427819",
  Zig: "#ec915c",
  Nim: "#37775b",
  Elixir: "#6e4a7e",
  Clojure: "#db5855",
  Erlang: "#b83998",
  Julia: "#a270ba",
  R: "#198ce7",
  Perl: "#0298c3",
  MATLAB: "#e16737",
  Solidity: "#aa6746",
  Assembly: "#6e4c13",
}

// API response shapes
interface GitHubUserResponse {
  login: string; name: string | null; avatar_url: string; bio: string | null;
  location: string | null; company: string | null; blog: string | null;
  public_repos: number; followers: number; following: number;
  created_at: string; html_url: string;
}
interface GitHubRepoResponse {
  id: number; name: string; full_name: string; description: string | null;
  html_url: string; stargazers_count: number; forks_count: number;
  language: string | null; topics: string[]; updated_at: string;
  fork: boolean; archived: boolean;
}
interface GitHubCommitWeek { week: number; total: number; days: number[] }

interface GitLabUserResponse {
  id: number; username: string; name: string; avatar_url: string;
  bio: string | null; location: string | null; organization: string | null;
  website_url: string | null; followers: number; following: number;
  created_at: string; web_url: string;
}
interface GitLabProjectResponse {
  id: number; path: string; path_with_namespace: string;
  description: string | null; web_url: string; star_count: number;
  forks_count: number; programming_language: string | null;
  topics: string[]; last_activity_at: string; fork: boolean; archived: boolean;
}

interface CodebergUserResponse {
  login: string; full_name: string | null; avatar_url: string;
  description: string | null; location: string | null;
  organization: string | null; website: string | null;
  followers_count: number; following_count: number;
  created_at: string;
}
interface CodebergRepoResponse {
  id: number; name: string; full_name: string; description: string | null;
  html_url: string; stars_count: number; forks_count: number;
  language: string | null; topics: string[]; updated_at: string;
  fork: boolean; archived: boolean;
}

interface SourceHutProfileResponse {
  name: string | null; avatar_url: string | null; bio: string | null;
  location: string | null; url: string | null; created: string;
}
interface SourceHutRepoResponse {
  id: string; name: string; description: string | null;
  updated: string; created: string;
}

interface BitbucketUserResponse {
  username: string; display_name: string; location: string | null;
  website: string | null; created_on: string;
  followers_count: number; following_count: number;
  links: { avatar?: { href?: string }; html?: { href?: string } };
}
interface BitbucketRepoResponse {
  uuid: string; name: string; full_name: string;
  description: string | null; language: string | null;
  updated_on: string; created_on: string; parent: unknown;
  links: { html?: { href?: string } };
}

export function getLanguageColor(lang: string): string {
  return LANGUAGE_COLORS[lang] ?? "#6b7280"
}

export function parseGitUrl(url: string): ParsedUrl | null {
  url = url.trim().replace(/\/$/, "")
  const clean = url.replace(/^https?:\/\//, "").replace(/^www\./, "")

  const providers: [ParsedUrl["provider"], RegExp][] = [
    ["github", /^github\.com\/([a-zA-Z0-9._-]+)/],
    ["gitlab", /^gitlab\.com\/([a-zA-Z0-9._-]+)/],
    ["codeberg", /^codeberg\.org\/([a-zA-Z0-9._-]+)/],
    ["sourcehut", /^git\.sr\.ht\/~([a-zA-Z0-9._-]+)/],
    ["bitbucket", /^bitbucket\.org\/([a-zA-Z0-9._-]+)/],
  ]

  for (const [provider, regex] of providers) {
    const match = clean.toLowerCase().match(regex)
    if (match) return { provider, username: match[1] }
  }

  return null
}

export async function fetchProfileData(rawUrl: string): Promise<ProfileData> {
  const parsed = parseGitUrl(rawUrl)
  if (!parsed) {
    throw new Error(
      "Could not recognize git forge URL. Supported: GitHub, GitLab, Codeberg, SourceHut, Bitbucket"
    )
  }

  switch (parsed.provider) {
    case "github":
      return fetchGitHubProfile(parsed.username)
    case "gitlab":
      return fetchGitLabProfile(parsed.username)
    case "codeberg":
      return fetchCodebergProfile(parsed.username)
    case "sourcehut":
      return fetchSourceHutProfile(parsed.username)
    case "bitbucket":
      return fetchBitbucketProfile(parsed.username)
  }
}

async function fetchGitHubProfile(username: string): Promise<ProfileData> {
  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${username}`),
    fetch(
      `https://api.github.com/users/${username}/repos?per_page=30&sort=updated&type=owner`
    ),
  ])

  if (!userRes.ok) {
    if (userRes.status === 404) throw new Error(`GitHub user "${username}" not found`)
    throw new Error(`GitHub API error: ${userRes.status}`)
  }

  const userData = (await userRes.json()) as GitHubUserResponse
  const reposData = (await reposRes.json()) as GitHubRepoResponse[]

  const user: GitUser = {
    login: userData.login,
    name: userData.name,
    avatarUrl: userData.avatar_url,
    bio: userData.bio,
    location: userData.location,
    company: userData.company,
    blog: userData.blog,
    publicRepos: userData.public_repos,
    followers: userData.followers,
    following: userData.following,
    createdAt: userData.created_at,
    htmlUrl: userData.html_url,
  }

  const repos: GitRepo[] = reposData.map((r) => ({
    id: r.id,
    name: r.name,
    fullName: r.full_name,
    description: r.description,
    htmlUrl: r.html_url,
    stars: r.stargazers_count,
    forks: r.forks_count,
    language: r.language,
    topics: r.topics,
    updatedAt: r.updated_at,
    fork: r.fork,
    archived: r.archived,
  }))

  const nonForkRepos = repos.filter((r) => !r.fork)
  const topRepos = [...nonForkRepos]
    .sort((a, b) => b.stars - a.stars)
    .slice(0, 5)

  const [commitResults, langResults] = await Promise.all([
    Promise.allSettled(
      topRepos.map((r) =>
        fetch(
          `https://api.github.com/repos/${username}/${r.name}/stats/commit_activity`
        ).then((res) => (res.ok ? res.json() : []))
      )
    ),
    Promise.allSettled(
      topRepos.map((r) =>
        fetch(
          `https://api.github.com/repos/${username}/${r.name}/languages`
        ).then((res) => (res.ok ? res.json() : {}))
      )
    ),
  ])

  const weeklyMap = new Map<number, number>()
  for (const result of commitResults) {
    if (result.status !== "fulfilled") continue
    const weeks = result.value as GitHubCommitWeek[]
    if (!Array.isArray(weeks)) continue
    for (const w of weeks) {
      weeklyMap.set(w.week, (weeklyMap.get(w.week) || 0) + w.total)
    }
  }

  const commitActivity: WeeklyCommits[] = Array.from(weeklyMap.entries())
    .map(([week, total]) => ({ week, total }))
    .sort((a, b) => a.week - b.week)

  const langMap = new Map<string, number>()
  for (const result of langResults) {
    if (result.status !== "fulfilled") continue
    const langs = result.value as Record<string, number>
    for (const [lang, bytes] of Object.entries(langs)) {
      langMap.set(lang, (langMap.get(lang) || 0) + bytes)
    }
  }

  const totalBytes = Array.from(langMap.values()).reduce((a, b) => a + b, 0)
  const languageStats: LanguageStat[] = Array.from(langMap.entries())
    .map(([name, value]) => ({
      name,
      value: totalBytes > 0 ? Math.round((value / totalBytes) * 100) : 0,
      color: getLanguageColor(name),
    }))
    .sort((a, b) => b.value - a.value)

  return { user, repos, commitActivity, languageStats }
}

async function fetchGitLabProfile(username: string): Promise<ProfileData> {
  const userRes = await fetch(
    `https://gitlab.com/api/v4/users?username=${encodeURIComponent(username)}`
  )

  if (!userRes.ok) throw new Error(`GitLab API error: ${userRes.status}`)
  const users = (await userRes.json()) as GitLabUserResponse[]
  if (!users.length) throw new Error(`GitLab user "${username}" not found`)

  const userData = users[0]
  const userId = userData.id

  const reposRes = await fetch(
    `https://gitlab.com/api/v4/users/${userId}/projects?per_page=30&sort=updated`
  )
  const reposData = (await reposRes.json()) as GitLabProjectResponse[]

  const user: GitUser = {
    login: userData.username,
    name: userData.name,
    avatarUrl: userData.avatar_url,
    bio: userData.bio ?? null,
    location: userData.location ?? null,
    company: userData.organization ?? null,
    blog: userData.website_url ?? null,
    publicRepos: reposData.length,
    followers: userData.followers ?? 0,
    following: userData.following ?? 0,
    createdAt: userData.created_at,
    htmlUrl: userData.web_url,
  }

  const repos: GitRepo[] = reposData.map((r) => ({
    id: r.id,
    name: r.path,
    fullName: r.path_with_namespace,
    description: r.description ?? null,
    htmlUrl: r.web_url,
    stars: r.star_count ?? 0,
    forks: r.forks_count ?? 0,
    language: r.programming_language ?? null,
    topics: r.topics,
    updatedAt: r.last_activity_at,
    fork: r.fork,
    archived: r.archived ?? false,
  }))

  const langMap = new Map<string, number>()
  for (const repo of repos) {
    if (repo.language) {
      langMap.set(repo.language, (langMap.get(repo.language) || 0) + 1)
    }
  }

  const total = Array.from(langMap.values()).reduce((a, b) => a + b, 0)
  const languageStats: LanguageStat[] = Array.from(langMap.entries())
    .map(([name, value]) => ({
      name,
      value: Math.round((value / total) * 100),
      color: getLanguageColor(name),
    }))
    .sort((a, b) => b.value - a.value)

  return { user, repos, commitActivity: [], languageStats }
}

async function fetchCodebergProfile(username: string): Promise<ProfileData> {
  const apiBase = "https://codeberg.org/api/v1"

  const [userRes, reposRes] = await Promise.all([
    fetch(`${apiBase}/users/${encodeURIComponent(username)}`),
    fetch(`${apiBase}/users/${encodeURIComponent(username)}/repos?limit=30`),
  ])

  if (!userRes.ok) {
    if (userRes.status === 404) throw new Error(`Codeberg user "${username}" not found`)
    throw new Error(`Codeberg API error: ${userRes.status}`)
  }

  const userData = (await userRes.json()) as CodebergUserResponse
  const reposData = (await reposRes.json()) as CodebergRepoResponse[]

  const user: GitUser = {
    login: userData.login,
    name: userData.full_name ?? userData.login,
    avatarUrl: userData.avatar_url,
    bio: userData.description ?? null,
    location: userData.location ?? null,
    company: userData.organization ?? null,
    blog: userData.website ?? null,
    publicRepos: reposData.length,
    followers: userData.followers_count ?? 0,
    following: userData.following_count ?? 0,
    createdAt: userData.created_at,
    htmlUrl: `https://codeberg.org/${username}`,
  }

  const repos: GitRepo[] = reposData
    .filter((r) => !r.fork)
    .map((r) => ({
      id: r.id,
      name: r.name,
      fullName: r.full_name,
      description: r.description ?? null,
      htmlUrl: r.html_url,
      stars: r.stars_count ?? 0,
      forks: r.forks_count ?? 0,
      language: r.language ?? null,
      topics: r.topics,
      updatedAt: r.updated_at,
      fork: r.fork ?? false,
      archived: r.archived ?? false,
    }))

  const topRepos = [...repos]
    .sort((a, b) => b.stars - a.stars)
    .slice(0, 5)

  const [commitResults, langResults] = await Promise.all([
    Promise.allSettled(
      topRepos.map((r) =>
        fetch(
          `${apiBase}/repos/${username}/${r.name}/stats/commit_activity`
        ).then((res) => (res.ok ? res.json() : []))
      )
    ),
    Promise.allSettled(
      topRepos.map((r) =>
        fetch(
          `${apiBase}/repos/${username}/${r.name}/languages`
        ).then((res) => (res.ok ? res.json() : {}))
      )
    ),
  ])

  const weeklyMap = new Map<number, number>()
  for (const result of commitResults) {
    if (result.status !== "fulfilled") continue
    const weeks = result.value as GitHubCommitWeek[]
    if (!Array.isArray(weeks)) continue
    for (const w of weeks) {
      weeklyMap.set(w.week, (weeklyMap.get(w.week) || 0) + w.total)
    }
  }

  const commitActivity: WeeklyCommits[] = Array.from(weeklyMap.entries())
    .map(([week, total]) => ({ week, total }))
    .sort((a, b) => a.week - b.week)

  const langMap = new Map<string, number>()
  for (const result of langResults) {
    if (result.status !== "fulfilled") continue
    const langs = result.value as Record<string, number>
    for (const [lang, bytes] of Object.entries(langs)) {
      langMap.set(lang, (langMap.get(lang) || 0) + bytes)
    }
  }

  const totalBytes = Array.from(langMap.values()).reduce((a, b) => a + b, 0)
  const languageStats: LanguageStat[] = Array.from(langMap.entries())
    .map(([name, value]) => ({
      name,
      value: totalBytes > 0 ? Math.round((value / totalBytes) * 100) : 0,
      color: getLanguageColor(name),
    }))
    .sort((a, b) => b.value - a.value)

  return { user, repos, commitActivity, languageStats }
}

async function fetchSourceHutProfile(username: string): Promise<ProfileData> {
  const apiBase = "https://git.sr.ht/api"
  const headers = { "User-Agent": "git-profile/1.0" }

  const [profileRes, reposRes] = await Promise.all([
    fetch(`${apiBase}/~${username}/profile`, { headers }),
    fetch(`${apiBase}/~${username}/repos`, { headers }),
  ])

  if (!profileRes.ok) {
    if (profileRes.status === 404) throw new Error(`SourceHut user "${username}" not found`)
    throw new Error(`SourceHut API error: ${profileRes.status}`)
  }

  const profileData = (await profileRes.json()) as SourceHutProfileResponse
  const reposJson = (await reposRes.json()) as { results?: SourceHutRepoResponse[] }
  const reposData = reposJson.results ?? []

  const user: GitUser = {
    login: username,
    name: profileData.name ?? username,
    avatarUrl: profileData.avatar_url ?? "",
    bio: profileData.bio ?? null,
    location: profileData.location ?? null,
    company: null,
    blog: profileData.url ?? null,
    publicRepos: reposData.length,
    followers: 0,
    following: 0,
    createdAt: profileData.created ?? "",
    htmlUrl: `https://git.sr.ht/~${username}`,
  }

  const repos: GitRepo[] = reposData.map((r) => ({
    id: 0,
    name: r.name,
    fullName: `~${username}/${r.name}`,
    description: r.description ?? null,
    htmlUrl: `https://git.sr.ht/~${username}/${r.name}`,
    stars: 0,
    forks: 0,
    language: null,
    topics: [],
    updatedAt: r.updated ?? r.created ?? "",
    fork: false,
    archived: false,
  }))

  return { user, repos, commitActivity: [], languageStats: [] }
}

async function fetchBitbucketProfile(username: string): Promise<ProfileData> {
  const apiBase = "https://api.bitbucket.org/2.0"

  const [userRes, reposRes] = await Promise.all([
    fetch(`${apiBase}/users/${encodeURIComponent(username)}`),
    fetch(
      `${apiBase}/repositories/${encodeURIComponent(username)}?pagelen=30&sort=-updated_on`
    ),
  ])

  if (!userRes.ok) {
    if (userRes.status === 404) throw new Error(`Bitbucket user "${username}" not found`)
    throw new Error(`Bitbucket API error: ${userRes.status}`)
  }

  const userData = (await userRes.json()) as BitbucketUserResponse
  const reposJson = (await reposRes.json()) as { values?: BitbucketRepoResponse[] }
  const reposData = reposJson.values ?? []

  const user: GitUser = {
    login: userData.username,
    name: userData.display_name,
    avatarUrl: userData.links?.avatar?.href ?? "",
    bio: null,
    location: userData.location ?? null,
    company: null,
    blog: userData.website ?? null,
    publicRepos: reposData.length,
    followers: userData.followers_count ?? 0,
    following: userData.following_count ?? 0,
    createdAt: userData.created_on ?? "",
    htmlUrl: `https://bitbucket.org/${username}`,
  }

  const repos: GitRepo[] = reposData
    .filter((r) => !r.parent)
    .map((r) => ({
      id: 0,
      name: r.name,
      fullName: r.full_name ?? r.name,
      description: r.description ?? null,
      htmlUrl: r.links?.html?.href ?? `https://bitbucket.org/${r.full_name}`,
      stars: 0,
      forks: 0,
      language: r.language ?? null,
      topics: [],
      updatedAt: r.updated_on ?? r.created_on ?? "",
      fork: r.parent !== undefined,
      archived: false,
    }))

  const langMap = new Map<string, number>()
  for (const repo of repos) {
    if (repo.language) {
      langMap.set(repo.language, (langMap.get(repo.language) || 0) + 1)
    }
  }

  const total = Array.from(langMap.values()).reduce((a, b) => a + b, 0)
  const languageStats: LanguageStat[] = Array.from(langMap.entries())
    .map(([name, value]) => ({
      name,
      value: total > 0 ? Math.round((value / total) * 100) : 0,
      color: getLanguageColor(name),
    }))
    .sort((a, b) => b.value - a.value)

  return { user, repos, commitActivity: [], languageStats }
}
