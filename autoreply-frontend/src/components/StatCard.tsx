import React from "react";

type Props = {
  title: string;
  value: string | number;
  sub?: string;
  icon?: React.ReactNode;
};

export default function StatCard({ title, value, sub, icon }: Props) {
  return (
    <div className="card p-4 flex items-center gap-4">
      <div className="size-11 grid place-items-center rounded-xl bg-pink-100 text-pink-700 text-xl">
        {icon ?? "📊"}
      </div>
      <div className="flex-1">
        <div className="text-sm text-slate-500">{title}</div>
        <div className="text-2xl font-bold mt-1">{value}</div>
        {sub && <div className="text-xs text-emerald-600 mt-1">{sub}</div>}
      </div>
    </div>
  );
}
