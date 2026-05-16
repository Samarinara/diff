"use client"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { PieChart, Pie, Cell } from "recharts"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import type { LanguageStat } from "@/lib/git-providers"

export function LanguageChart({ data }: { data: LanguageStat[] }) {
  if (!data.length) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Languages</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center rounded-lg border text-sm text-muted-foreground">
            No language data available
          </div>
        </CardContent>
      </Card>
    )
  }

  const top = data.slice(0, 8)
  const other = data.slice(8)
  const chartData =
    other.length > 0
      ? [
          ...top,
          {
            name: "Other",
            value: other.reduce((s, l) => s + l.value, 0),
            color: "#6b7280",
          },
        ]
      : top

  const topLanguage = chartData[0]

  const chartConfig = Object.fromEntries(
    chartData.map((l) => [l.name, { label: l.name, color: l.color }])
  )

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Languages</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-56 w-full"
        >
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              innerRadius={55}
              outerRadius={85}
              strokeWidth={2}
              stroke="hsl(var(--background))"
            >
              {chartData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            {topLanguage && (
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="middle"
              >
                <tspan
                  x="50%"
                  dy="-0.4em"
                  className="fill-foreground text-xl font-bold"
                >
                  {topLanguage.value}%
                </tspan>
                <tspan
                  x="50%"
                  dy="1.3em"
                  className="fill-muted-foreground text-[10px]"
                >
                  {topLanguage.name}
                </tspan>
              </text>
            )}
            <ChartTooltip
              content={
                <ChartTooltipContent
                  formatter={(value) =>
                    value != null ? `${value}%` : ""
                  }
                />
              }
            />
            <ChartLegend content={<ChartLegendContent />} />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
