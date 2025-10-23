import { useEffect, useState } from "react";
import { getKpis } from "../lib/api";
import type { KPIs } from "../lib/api";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export default function Dashboard() {
  const [kpis, setKpis] = useState<KPIs>({
    newToday: 0,
    autoSent: 0,
    quotesCount: 0,
    convRate: 0,
    last7Days: [],
  });

  useEffect(() => {
    getKpis().then(setKpis);
  }, []);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold">שלום, Liav 👋</h1>
        <p className="text-slate-500">הנה מה שקרה היום</p>
      </header>

      {/* KPIs */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card">
          <div className="text-slate-500">פניות חדשות היום</div>
          <div className="text-4xl font-bold mt-2">{kpis.newToday}</div>
          <div className="text-emerald-600 text-sm mt-2">+12% מאתמול</div>
        </div>

        <div className="card">
          <div className="text-slate-500">מענה אוטומטי נשלחו</div>
          <div className="text-4xl font-bold mt-2">{kpis.autoSent}</div>
          <div className="text-emerald-600 text-sm mt-2">חיסכון בזמן</div>
        </div>

        <div className="card">
          <div className="text-slate-500">הצעות מחיר מותאמות</div>
          <div className="text-4xl font-bold mt-2">{kpis.quotesCount}</div>
        </div>
      </section>

      {/* Conversion */}
      <section className="card">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-slate-500">שיעור המרה</div>
            <div className="text-3xl font-bold mt-1">
              {(kpis.convRate * 100).toFixed(1)}%
            </div>
            <a className="text-emerald-600 text-sm" href="#">
              מחירון חכם
            </a>
          </div>
          <div className="w-full max-w-[420px] h-40">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={kpis.last7Days}>
                <XAxis dataKey="day" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" fill="#f472b6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* Quick actions + Recent */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card space-y-2">
          <div className="font-semibold">פעולות מהירות</div>
          <button className="w-full py-3 rounded-xl bg-fuchsia-600 text-white">
            צור מענה אוטומטי חדש
          </button>
          <button className="w-full py-3 rounded-xl bg-slate-100">
            צור הצעת מחיר
          </button>
          <button className="w-full py-3 rounded-xl bg-slate-100">
            כל ההודעות
          </button>
        </div>

        <RecentActivity />
      </section>
    </div>
  );
}

function RecentActivity() {
  const [items, setItems] = useState<
    Array<{ id: string; title: string; status: string; amount: number; time: string }>
  >([]);

  useEffect(() => {
    import("../lib/api").then((m) => m.getRecent().then(setItems));
  }, []);

  const chip = (s: string) => {
    const map: Record<string, string> = {
      sent: "bg-fuchsia-100 text-fuchsia-700",
      draft: "bg-amber-100 text-amber-700",
      accepted: "bg-emerald-100 text-emerald-700",
    };
    return `px-3 py-1 rounded-full text-sm ${map[s] ?? "bg-slate-100"}`;
  };

  return (
    <div className="card lg:col-span-2">
      <div className="font-semibold mb-3">פעילות אחרונה</div>
      <ul className="divide-y">
        {items.map((it) => (
          <li key={it.id} className="py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-fuchsia-100 text-fuchsia-700 grid place-items-center">
                📄
              </div>
              <div>
                <div className="font-medium">{it.title}</div>
                <div className="text-slate-500 text-sm">${it.amount.toFixed(2)}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className={chip(it.status)}>{it.status}</span>
              <span className="text-slate-500 text-sm">{it.time}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
