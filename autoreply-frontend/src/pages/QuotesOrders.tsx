import { useEffect, useState } from "react";
import { getQuotes } from "../lib/api";
import type { Quote } from "../lib/api";

export default function QuotesOrders() {
  const [rows, setRows] = useState<Quote[]>([]);

  useEffect(() => {
    getQuotes().then(setRows);
  }, []);

  const badge = (status: string) => {
    const map: Record<string, string> = {
      sent: "bg-fuchsia-100 text-fuchsia-700",
      draft: "bg-amber-100 text-amber-700",
      accepted: "bg-emerald-100 text-emerald-700",
    };
    return `inline-flex items-center px-3 py-1 rounded-full text-sm ${map[status]}`;
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">הצעות מחיר והזמנות</h1>

      <div className="card overflow-x-auto">
        <table className="min-w-[640px] w-full">
          <thead className="text-slate-500 text-sm">
            <tr>
              <th className="text-right p-2">לקוח</th>
              <th className="text-right p-2">סכום</th>
              <th className="text-right p-2">סטטוס</th>
              <th className="text-right p-2">תאריך</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((q) => (
              <tr key={q.id} className="border-t">
                <td className="p-2">{q.clientName}</td>
                <td className="p-2">${q.amount.toFixed(2)}</td>
                <td className="p-2">
                  <span className={badge(q.status)}>{q.status}</span>
                </td>
                <td className="p-2 text-slate-500 text-sm">{q.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
