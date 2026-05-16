import { AlertCircle } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

export function ErrorBanner({ message }: { message: string }) {
  return (
    <Card className="mt-4 border-destructive/20">
      <CardContent className="flex items-center gap-3 pt-6">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-destructive/10">
          <AlertCircle className="size-4 text-destructive" />
        </div>
        <div>
          <p className="text-sm font-medium">Error</p>
          <p className="text-xs text-muted-foreground">{message}</p>
        </div>
      </CardContent>
    </Card>
  )
}
