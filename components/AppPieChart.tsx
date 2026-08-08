"use client";

import { Label, Pie, PieChart, Cell } from "recharts";
import {
  ChartTooltip,
  ChartTooltipContent,
  ChartContainer,
} from "@/components/ui/chart";
import { TrendingUp } from "lucide-react";

const COLORS = ["#22c55e", "#3b82f6", "#facc15", "#f97316", "#ef4444"];

type StatusData = {
  status: string;
  count: number;
};

type AppPieChartProps = {
  data: StatusData[];
};

const AppPieChart = ({ data }: AppPieChartProps) => {
  if (!data || data.length === 0) return null;

  const chartData = data.map((item, index) => ({
    name: item.status,
    value: item.count,
    fill: COLORS[index % COLORS.length],
  }));

  const totalOrders = chartData.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div>
      <h1 className="text-lg font-medium mb-6">Orders by Status</h1>

      <ChartContainer config={{}}>
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent />} />

          <Pie data={chartData} dataKey="value" nameKey="name" outerRadius={80}>
            {chartData.map((entry, index) => (
              <Cell key={index} fill={entry.fill} />
            ))}

            <Label
              content={({ viewBox }) => {
                if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                  return (
                    <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle">
                      <tspan
                        x={viewBox.cx}
                        y={viewBox.cy}
                        className="fill-foreground text-2xl font-bold"
                      >
                        {totalOrders}
                      </tspan>

                      <tspan
                        x={viewBox.cx}
                        y={viewBox.cy + 20}
                        className="fill-muted-foreground"
                      >
                        Orders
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
        Order Statistics
        <TrendingUp className="h-4 w-4 text-green-500" />
      </div>
    </div>
  );
};

export default AppPieChart;
