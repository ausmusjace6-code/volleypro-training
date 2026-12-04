import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';
import { weeklySeries } from '@/lib/stats';

export default function WeeklyActivityChart({ completions }) {
  const data = weeklySeries(completions, 6);
  return (
    <div className="h-40 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 6, right: 4, left: -22, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#242424" vertical={false} />
          <XAxis dataKey="label" tick={{ fill: '#8b8b8b', fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#8b8b8b', fontSize: 10 }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip
            contentStyle={{ background: '#161616', border: '1px solid #2a2a2a', borderRadius: 8, fontSize: 11 }}
            labelStyle={{ color: '#f5f5f5' }}
            cursor={{ fill: 'rgba(198,255,20,0.06)' }}
          />
          <Bar dataKey="sessions" name="Sessions" fill="#c6ff14" radius={[3, 3, 0, 0]} maxBarSize={34} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}