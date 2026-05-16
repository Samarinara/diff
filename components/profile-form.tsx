"use client"

import { useState, useRef } from "react"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const FORGES = [
  { name: "GitHub", url: "github.com/" },
  { name: "GitLab", url: "gitlab.com/" },
  { name: "Codeberg", url: "codeberg.org/" },
  { name: "SourceHut", url: "git.sr.ht/~" },
  { name: "Bitbucket", url: "bitbucket.org/" },
]

export function ProfileForm({
  onSubmit,
  isLoading,
}: {
  onSubmit: (url: string) => void
  isLoading: boolean
}) {
  const [url, setUrl] = useState("")
  const inputRef = useRef<HTMLInputElement>(null)

  function handleQuickFill(forgeUrl: string) {
    setUrl(forgeUrl)
    inputRef.current?.focus()
  }

  return (
    <div className="mx-auto max-w-xl">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          ref={inputRef}
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="github.com/username"
          className="h-12 pl-10 pr-4 text-base"
          onKeyDown={(e) => e.key === "Enter" && onSubmit(url)}
        />
      </div>
      <div className="mt-3 flex flex-wrap justify-center gap-2">
        {FORGES.map((forge) => (
          <button
            key={forge.name}
            type="button"
            onClick={() => handleQuickFill(forge.url)}
            className="rounded-full border px-3 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {forge.name}
          </button>
        ))}
      </div>
      <Button
        className="mt-4 w-full"
        disabled={!url.trim() || isLoading}
        onClick={() => onSubmit(url)}
      >
        {isLoading ? "Loading..." : "Generate Profile"}
      </Button>
    </div>
  )
}
