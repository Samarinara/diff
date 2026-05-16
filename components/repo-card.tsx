import { Star, GitFork } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { getLanguageColor } from "@/lib/git-providers"
import type { GitRepo } from "@/lib/git-providers"

export function RepoCard({ repo }: { repo: GitRepo }) {
  return (
    <div className="group flex flex-col gap-2.5 rounded-xl border p-4 transition-all hover:border-ring/50 hover:shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <a
          href={repo.htmlUrl}
          target="_blank"
          rel="noreferrer"
          className="truncate font-medium hover:underline"
        >
          {repo.name}
        </a>
        <a
          href={`${repo.htmlUrl}/stargazers`}
          target="_blank"
          rel="noreferrer"
          className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
        >
          <Star className="size-3" />
          {repo.stars}
        </a>
      </div>
      {repo.description && (
        <p className="line-clamp-2 text-xs text-muted-foreground">
          {repo.description}
        </p>
      )}
      <div className="mt-auto flex flex-wrap items-center gap-3 pt-1">
        {repo.language && (
          <div className="flex items-center gap-1.5">
            <span
              className="size-2 shrink-0 rounded-full"
              style={{ backgroundColor: getLanguageColor(repo.language) }}
            />
            <span className="text-[11px] text-muted-foreground">
              {repo.language}
            </span>
          </div>
        )}
        <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
          <GitFork className="size-3" />
          {repo.forks}
        </div>
        {repo.topics.slice(0, 3).map((topic) => (
          <Badge key={topic} variant="secondary" className="text-[10px]">
            {topic}
          </Badge>
        ))}
      </div>
    </div>
  )
}
