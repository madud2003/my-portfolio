// Fetches your public repositories from GitHub.
// Runs on the server; the page is rebuilt in the background at most once an hour
// (see `revalidate` in app/page.tsx), so new repos and pushes show up automatically.

export type Repo = {
  name: string
  description: string
  url: string
  homepage: string
  language: string
  stars: number
  topics: string[]
  pushedAt: string
}

type ApiRepo = {
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  stargazers_count: number
  topics?: string[]
  pushed_at: string
  fork: boolean
  archived: boolean
  private: boolean
}

type Options = {
  /** Repo names to leave out, e.g. this portfolio itself. */
  hide?: string[]
  /** Include forks (default false). */
  forks?: boolean
  /** Maximum number of repos returned (default 12). */
  limit?: number
}

export async function getRepos(username: string, options: Options = {}): Promise<Repo[]> {
  const { hide = [], forks = false, limit = 12 } = options
  const api = process.env.GITHUB_API_URL ?? 'https://api.github.com'
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
  }
  // Optional: a token raises the rate limit from 60 to 5,000 requests/hour.
  // A token with NO scopes is enough for public repos.
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

  try {
    const res = await fetch(`${api}/users/${username}/repos?per_page=100&sort=pushed&type=owner`, {
      headers,
      next: { revalidate: 3600 },
    })
    if (!res.ok) {
      console.warn(`GitHub API returned ${res.status}; showing projects without live repos.`)
      return []
    }
    const data = (await res.json()) as ApiRepo[]
    const hidden = new Set([...hide, username].map((n) => n.toLowerCase()))

    return data
      .filter((r) => !r.private && !r.archived && (forks || !r.fork) && !hidden.has(r.name.toLowerCase()))
      .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
      .slice(0, limit)
      .map((r) => ({
        name: r.name,
        description: r.description ?? '',
        url: r.html_url,
        homepage: r.homepage ?? '',
        language: r.language ?? '',
        stars: r.stargazers_count,
        topics: r.topics ?? [],
        pushedAt: r.pushed_at,
      }))
  } catch (error) {
    console.warn('Could not reach the GitHub API; showing projects without live repos.', error)
    return []
  }
}
