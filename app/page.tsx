import { Portfolio } from '@/components/portfolio'
import { getRepos } from '@/lib/github'
import { portfolio } from '@/lib/portfolio'

// Rebuild this page in the background at most once an hour, so new GitHub repos show up on their own.
export const revalidate = 3600

export default async function Page() {
  const repos = await getRepos(portfolio.githubUser, { hide: portfolio.hideRepos })
  return <Portfolio repos={repos} />
}
