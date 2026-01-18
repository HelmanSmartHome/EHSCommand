'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import {
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartData = [
  { role: 'Forklift Ops', compliance: 95, fill: 'var(--color-forklift)' },
  { role: 'Pickers', compliance: 82, fill: 'var(--color-pickers)' },
  { role: 'Loaders', compliance: 75, fill: 'var(--color-loaders)' },
  { role: 'Supervisors', compliance: 100, fill: 'var(--color-supervisors)' },
  { role: 'New Hires', compliance: 60, fill: 'var(--color-newhires)' },
];

const chartConfig = {
  compliance: {
    label: 'Compliance',
  },
  forklift: {
    label: 'Forklift Ops',
    color: 'hsl(var(--chart-1))',
  },
  pickers: {
    label: 'Pickers',
    color: 'hsl(var(--chart-2))',
  },
  loaders: {
    label: 'Loaders',
    color: 'hsl(var(--chart-3))',
  },
  supervisors: {
    label: 'Supervisors',
    color: 'hsl(var(--chart-4))',
  },
  newhires: {
    label: 'New Hires',
    color: 'hsl(var(--chart-5))',
  },
};

export default function TrainingComplianceChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={chartData} margin={{ top: 20, right: 20, left: -10, bottom: 0 }} accessibilityLayer>
          <XAxis
            dataKey="role"
            stroke="#888888"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            stroke="#888888"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip
            cursor={false}
            content={<ChartTooltipContent indicator="dot" />}
          />
          <Bar dataKey="compliance" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
}
