"use client";

import { Label, Pie, PieChart, Cell } from "recharts";
import {
  ChartTooltip,
  ChartTooltipContent,
  ChartContainer,
} from "@/components/ui/chart";
import { TrendingUp } from "lucide-react";

const COLORS = [
  "red",
  "blue",
  "green",
  "yellow",
  "orange",
];

type Event = {
  tags: string[];
};

const AppPieChart = ({ events }: { events: Event[] }) => {
  if (!events || events.length === 0) return null;

  const categoryCounts = events.reduce((acc, event) => {
    const category = event.tags?.[0] || "uncategorized";
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const chartData = Object.entries(categoryCounts).map(
    ([name, value], index) => ({
      name,
      value,
      fill: COLORS[index % COLORS.length],
    })
  );

  const totalEvents = chartData.reduce(
    (acc, curr) => acc + curr.value,
    0
  );

  return (
    <div>
      <h1 className="text-lg font-medium mb-6">
        Events by Category
      </h1>

      <ChartContainer config={{}}>
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent />} />

          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            outerRadius={80}
          >
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.fill}
              />
            ))}

            <Label
              content={({ viewBox }) => {
                if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                  return (
                    <text
                      x={viewBox.cx}
                      y={viewBox.cy}
                      textAnchor="middle"
                    >
                      <tspan className="text-2xl font-bold">
                        {totalEvents}
                      </tspan>
                      <tspan
                        x={viewBox.cx}
                        y={(viewBox.cy || 0) + 20}
                      >
                        Total
                      </tspan>
                    </text>
                  );
                }
              }}
            />
          </Pie>
        </PieChart>
      </ChartContainer>

      <div className="mt-4 flex items-center gap-2 text-sm">
        Trending up
        <TrendingUp className="h-4 w-4 text-green-500" />
      </div>
    </div>
  );
};

export default AppPieChart;