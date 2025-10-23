import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function Layout() {
  return (
    <div className="min-h-dvh grid lg:grid-cols-[1fr,240px] bg-slate-50">
      <main className="p-6 lg:pr-8">
        <Outlet />
      </main>
      <Sidebar />
    </div>
  );
}
