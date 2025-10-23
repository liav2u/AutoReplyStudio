import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import Messages from "./pages/Messages";
import QuotesOrders from "./pages/QuotesOrders";
import Settings from "./pages/Settings";

export default function App() {
  console.log("✅ App mounted");

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/quotes" element={<QuotesOrders />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<div style={{ padding: 24 }}>404</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
