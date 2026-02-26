'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const data = [
  { difficulty: 'Easy', solved: 12, total: 12, fill: '#22c55e' },
  { difficulty: 'Medium', solved: 10, total: 15, fill: '#eab308' },
  { difficulty: 'Hard', solved: 2, total: 8, fill: '#ef4444' }
];

export function ProblemStatsChart() {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke="rgba(255, 255, 255, 0.1)"
            style={{ outline: 'none' }}
          />
          <XAxis 
            dataKey="difficulty" 
            stroke="rgba(255, 255, 255, 0.6)"
            style={{ fontSize: '12px' }}
          />
          <YAxis
            stroke="rgba(255, 255, 255, 0.3)"
            style={{ fontSize: '11px' }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--color-background))',
              border: '1px solid hsl(var(--color-border))',
              borderRadius: '8px',
              color: 'hsl(var(--color-foreground))'
            }}
          />
          <Legend />
          <Bar dataKey="solved" fill="hsl(var(--color-primary))" name="Solved" />
          <Bar dataKey="total" fill="hsl(var(--color-secondary))" name="Total" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
