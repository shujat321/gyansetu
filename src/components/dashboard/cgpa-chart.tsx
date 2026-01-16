'use client';

import {
  Line,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartConfig,
  ChartContainer,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Target } from 'lucide-react';

const cgpaData = [
  { semester: 1, cgpa: 8.5 },
  { semester: 2, cgpa: 8.62 },
  { semester: 3, cgpa: 8.75 },
  { semester: 4, cgpa: 8.9, type: 'projected' },
  { semester: 5, cgpa: 9.05, type: 'projected' },
  { semester: 6, cgpa: 9.2, type: 'projected' },
];

const chartConfig = {
  cgpa: {
    label: 'CGPA',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function CgpaChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="size-5" />
          CGPA Projection
        </CardTitle>
        <CardDescription>
          Project your future CGPA and set academic goals.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={cgpaData}
              margin={{ top: 20, right: 20, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis
                dataKey="semester"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => `Sem ${value}`}
              />
              <YAxis domain={[8, 10]} />
              <Tooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="cgpa"
                stroke="var(--color-cgpa)"
                strokeWidth={2}
                dot={true}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
