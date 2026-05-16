"use client"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import type { WeeklyCommits } from "@/lib/git-providers"

const chartConfig = {
  commits: {
    label: "Commits",
    color: "hsl(var(--chart-1))",
  },
} as const

export function CommitChart({ data }: { data: WeeklyCommits[] }) {
  if (!data.length) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Commit Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center rounded-lg border text-sm text-muted-foreground">
            No commit data available
          </div>
        </CardContent>
      </Card>
    )
  }

  const totalCommits = data.reduce((s, w) => s + w.total, 0)
  const chartData = data.map((d) => ({
    date: new Date(d.week * 1000).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    commits: d.total,
  }))

  return (
    <Card>
      <CardHeader>
        <CardTitle>Commit Activity</CardTitle>
        <div className="text-sm text-muted-foreground">
          <span className="font-semibold text-foreground">
            {totalCommits.toLocaleString()}
          </span>{" "}
          commits in the last year
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="aspect-[2/1] max-h-64 w-full"
        >
          <AreaChart
            data={chartData}
            margin={{ top: 4, right: 4, bottom: 4, left: -16 }}
          >
            <defs>
              <linearGradient id="fillCommits" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor="var(--color-commits)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="100%"
                  stopColor="var(--color-commits)"
                  stopOpacity={0.05}
                />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              interval="preserveStartEnd"
              minTickGap={40}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              allowDecimals={false}
            />
            <ChartTooltip
              content={<ChartTooltipContent />}
              cursor={{
                stroke: "hsl(var(--border))",
                strokeDasharray: "3 3",
              }}
            />
            <Area
              dataKey="commits"
              type="monotone"
              stroke="var(--color-commits)"
              fill="url(#fillCommits)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
