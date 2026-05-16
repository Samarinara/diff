import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { RepoCard } from "@/components/repo-card"
import type { GitRepo } from "@/lib/git-providers"

function RepoGridInner({ repos }: { repos: GitRepo[] }) {
  if (!repos.length) {
    return (
      <p className="py-8 text-center text-sm text-muted-foreground">
        No matching repositories
      </p>
    )
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {repos.map((repo) => (
        <RepoCard key={repo.id} repo={repo} />
      ))}
    </div>
  )
}

export function RepoGrid({ repos }: { repos: GitRepo[] }) {
  const nonFork = repos.filter((r) => !r.fork)
  const byStars = [...nonFork].sort((a, b) => b.stars - a.stars)
  const byRecent = [...nonFork].sort(
    (a, b) =>
      new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  )

  return (
    <div>
      <Tabs defaultValue="all">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">
            Repositories ({nonFork.length})
          </h3>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="stars">Most Starred</TabsTrigger>
            <TabsTrigger value="recent">Recent</TabsTrigger>
          </TabsList>
        </div>
        <TabsContent value="all">
          <RepoGridInner repos={byStars} />
        </TabsContent>
        <TabsContent value="stars">
          <RepoGridInner repos={byStars} />
        </TabsContent>
        <TabsContent value="recent">
          <RepoGridInner repos={byRecent} />
        </TabsContent>
      </Tabs>
    </div>
  )
}
