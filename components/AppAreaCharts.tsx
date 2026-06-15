"use client";
import { type ChartConfig } from "@/components/ui/chart"
import { Area,AreaChart,XAxis,YAxis } from "recharts"
import { ChartTooltipContent ,ChartLegend, ChartLegendContent,ChartTooltip,ChartContainer,type ChartConfig } from "@/components/ui/chart"

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237 },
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
    <ChartContainer config={chartConfig}>
      <AreaChart accessibilityLayer data={chartData} margin={{left:12,right:12,}}>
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
      <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
      <Area dataKey="desktop" type="natural" fill="var(--color-desktop)" fillOpacity={0.4} stroke="var(--color-desktop)" stackId="a" />
        <ChartLegend content={<ChartLegendContent />} />
      </AreaChart>
    </ChartContainer>
  )
}
export default AppCharts;