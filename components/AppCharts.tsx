"use client";

import { Bar, BarChart, XAxis, YAxis } from "recharts";
import {
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartContainer,
  type ChartConfig,
} from "@/components/ui/chart";

type ChartData = {
  month: string;
  orders: number;
};

type AppChartsProps = {
  chartData: ChartData[];
};

const chartConfig = {
  orders: {
    label: "Orders",
    color: "#2563eb",
  },
} satisfies ChartConfig;

const AppCharts = ({ chartData }: AppChartsProps) => {
  return (
    <>
      <h1 className="text-lg font-medium mb-6">
        Total Orders Per Month
      </h1>

      <ChartContainer
        config={chartConfig}
        className="min-h-[200px] w-full"
      >
        <BarChart accessibilityLayer data={chartData}>
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />

          <YAxis
            tickLine={false}
            tickMargin={10}
            axisLine={false}
          />

          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />

          <Bar
            dataKey="orders"
            fill="var(--color-orders)"
            radius={6}
          />
        </BarChart>
      </ChartContainer>
    </>
  );
};

export default AppCharts;