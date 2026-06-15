"use client";
import { Bar, BarChart,XAxis,YAxis } from "recharts"
import { ChartTooltipContent ,ChartLegend, ChartLegendContent,ChartTooltip,ChartContainer,type ChartConfig } from "@/components/ui/chart"

const chartData = [
  { month: "January", desktop: 186 },
  { month: "February", desktop: 305},
  { month: "March", desktop: 237},
  { month: "April", desktop: 73},
  { month: "May", desktop: 209},
  { month: "June", desktop: 214},
]
const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "#2563eb",
  },
} satisfies ChartConfig

const AppCharts = () => {
  return (
    <>
    <h1 className="text-lg font-medium mb-6">Total Visitors Per Month</h1>
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <XAxis
      dataKey="month"
      tickLine={false}
      tickMargin={10}
      axisLine={false}
      tickFormatter={(value) => value.slice(0, 3)}
    />
      <YAxis
      tickLine={false}
      tickMargin={10}
      axisLine={false}
      />
      <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />

        <Bar dataKey="desktop" fill="var(--color-desktop)" radius={6} />
      </BarChart>
    </ChartContainer>
    </>
  )
}
export default AppCharts;