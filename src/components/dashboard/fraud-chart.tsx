"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const data = [
  { name: "Day 1", safe: 4000, flagged: 240 },
  { name: "Day 5", safe: 3000, flagged: 139 },
  { name: "Day 10", safe: 2000, flagged: 980 },
  { name: "Day 15", safe: 2780, flagged: 390 },
  { name: "Day 20", safe: 1890, flagged: 480 },
  { name: "Day 25", safe: 2390, flagged: 380 },
  { name: "Day 30", safe: 3490, flagged: 430 },
]

const chartConfig = {
  safe: {
    label: "Safe Transactions",
    color: "hsl(var(--primary))",
  },
  flagged: {
    label: "Flagged Suspicious",
    color: "hsl(var(--accent))",
  },
}

export function FraudChart() {
  return (
    <div className="h-[350px] w-full pt-4">
      <ChartContainer config={chartConfig}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
          <XAxis 
            dataKey="name" 
            stroke="hsl(var(--muted-foreground))" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
          />
          <YAxis 
            stroke="hsl(var(--muted-foreground))" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
            tickFormatter={(value) => `${value}`}
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <Bar dataKey="safe" fill="var(--color-safe)" radius={[4, 4, 0, 0]} />
          <Bar dataKey="flagged" fill="var(--color-flagged)" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ChartContainer>
    </div>
  )
}