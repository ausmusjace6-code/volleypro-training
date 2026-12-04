import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';
import { dailySeries } from '@/lib/stats';

export default function MonthlyActivityChart({ completions }) {
  const data = dailySeries(completions, 28);
  return (
    <div className="h-40 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 6, right: 6, left: -22, bottom: 0 }}>
          <defs>
            <linearGradient id="minuteFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c6ff14" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#c6ff14" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#242424" vertical={false} />
          <XAxis dataKey="label" tick={{ fill: '#8b8b8b', fontSize: 9 }} axisLine={false} tickLine={false} interval={6} />
          <YAxis tick={{ fill: '#8b8b8b', fontSize: 10 }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ background: '#161616', border: '1px solid #2a2a2a', borderRadius: 8, fontSize: 11 }}
            labelStyle={{ color: '#f5f5f5' }}
          />
          <Area type="monotone" dataKey="minutes" name="Minutes" stroke="#c6ff14" strokeWidth={2} fill="url(#minuteFill)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}