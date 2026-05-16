import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import type { GitUser } from "@/lib/git-providers"

export function ProfileCard({ user }: { user: GitUser }) {
  return (
    <Card>
      <CardContent className="flex items-center gap-4 pt-6">
        <Avatar className="size-14">
          <AvatarImage src={user.avatarUrl} alt={user.login} />
          <AvatarFallback>{(user.name ?? user.login)[0]}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <h2 className="text-base font-semibold">{user.name ?? user.login}</h2>
          <a
            href={user.htmlUrl}
            target="_blank"
            rel="noreferrer"
            className="text-xs text-muted-foreground hover:underline"
          >
            @{user.login}
          </a>
          {user.bio && (
            <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
              {user.bio}
            </p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-4 text-right">
          <div>
            <p className="text-lg font-bold">{user.publicRepos}</p>
            <p className="text-[10px] text-muted-foreground">Repos</p>
          </div>
          <div>
            <p className="text-lg font-bold">{user.followers}</p>
            <p className="text-[10px] text-muted-foreground">Followers</p>
          </div>
          <div>
            <p className="text-lg font-bold">{user.following}</p>
            <p className="text-[10px] text-muted-foreground">Following</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
