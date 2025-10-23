import { NavLink } from "react-router-dom";

const link =
  "block rounded-xl px-4 py-3 hover:bg-white/80 transition text-sm font-medium";

export default function Sidebar() {
  return (
    <aside className="bg-white/70 backdrop-blur border-l border-slate-200 p-4 lg:p-6">
      <div className="text-pink-600 font-semibold mb-6">AutoReply Studio</div>
      <nav className="space-y-1">
        <NavLink to="/dashboard" className={link}>Dashboard</NavLink>
        <NavLink to="/messages" className={link}>Messages</NavLink>
        <NavLink to="/quotes" className={link}>Quotes & Orders</NavLink>
        <NavLink to="/settings" className={link}>Settings</NavLink>
      </nav>
    </aside>
  );
}
