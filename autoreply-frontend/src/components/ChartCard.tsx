import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

type Point = { day: string; count: number };
export default function ChartCard({ data }: { data: Point[] }) {
  return (
    <div className="card p-4">
      <div className="font-semibold mb-3">פניות ב־7 הימים האחרונים</div>
      <div className="h-60">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="day" tickLine={false} axisLine={false} />
            <YAxis width={30} tickLine={false} axisLine={false} />
            <Tooltip />
            <Bar dataKey="count" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
