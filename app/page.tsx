"use client"

import { useState } from "react"
import { Search, GitBranch } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProfileForm } from "@/components/profile-form"
import { ProfileCard } from "@/components/profile-card"
import { StatsBar } from "@/components/stats-bar"
import { RepoGrid } from "@/components/repo-grid"
import { LanguageChart } from "@/components/language-chart"
import { LoadingSkeleton } from "@/components/loading-skeleton"
import { ErrorBanner } from "@/components/error-banner"
import { fetchProfileData, type ProfileData } from "@/lib/git-providers"

type PageState = "idle" | "loading" | "success" | "error"

export default function Page() {
  const [state, setState] = useState<PageState>("idle")
  const [data, setData] = useState<ProfileData | null>(null)
  const [error, setError] = useState("")

  async function handleSubmit(url: string) {
    setState("loading")
    setError("")
    try {
      const result = await fetchProfileData(url)
      setData(result)
      setState("success")
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to fetch profile")
      setState("error")
    }
  }

  function handleNewSearch() {
    setState("idle")
    setData(null)
    setError("")
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      {state === "idle" && (
        <div className="mt-12 mb-12 text-center">
          <div className="mb-4 flex justify-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10">
              <GitBranch className="size-6 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">diff</h1>
          <p className="mt-2 text-muted-foreground">
            Generate a beautiful profile from anyone's forge url
          </p>
        </div>
      )}

      {state !== "loading" && state !== "success" && (
        <ProfileForm onSubmit={handleSubmit} isLoading={false} />
      )}

      {state === "error" && <ErrorBanner message={error} />}

      {state === "loading" && <LoadingSkeleton />}

      {state === "success" && data && (
        <>
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-xl font-bold">Git Profile</h1>
            <Button variant="outline" size="sm" onClick={handleNewSearch}>
              <Search className="mr-1 size-3" />
              New Search
            </Button>
          </div>
          <div className="space-y-6">
            <ProfileCard user={data.user} />
            <div className="grid gap-6 lg:grid-cols-2">
              <StatsBar repos={data.repos} />
              <LanguageChart data={data.languageStats} />
            </div>
            <RepoGrid repos={data.repos} />
          </div>
        </>
      )}
    </div>
  )
}
