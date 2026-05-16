import { Book, Star, GitFork, Code2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import type { GitRepo } from "@/lib/git-providers"

export function StatsBar({ repos }: { repos: GitRepo[] }) {
  const totalStars = repos.reduce((s, r) => s + r.stars, 0)
  const totalForks = repos.reduce((s, r) => s + r.forks, 0)
  const totalRepos = repos.filter((r) => !r.fork).length
  const languages = new Set(repos.map((r) => r.language).filter(Boolean))
    .size

  const stats = [
    { icon: Book, label: "Repositories", value: totalRepos },
    { icon: Star, label: "Stars", value: totalStars },
    { icon: GitFork, label: "Forks", value: totalForks },
    { icon: Code2, label: "Languages", value: languages },
  ]

  return (
    <div className="grid grid-cols-2 gap-3">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-3 pt-6">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Icon className="size-4 text-primary" />
              </div>
              <div>
                <p className="text-lg font-bold leading-tight">
                  {stat.value.toLocaleString()}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
