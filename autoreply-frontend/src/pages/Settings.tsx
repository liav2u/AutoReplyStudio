export default function Settings() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">הגדרות</h1>

      <div className="card space-y-3">
        <div className="font-semibold">API</div>
        <div className="text-sm text-slate-600">
          VITE_API_URL: <code>{import.meta.env.VITE_API_URL ?? "(לא הוגדר)"}</code>
        </div>
        <div className="text-sm text-slate-600">
          USE_MOCK_AI: <code>{import.meta.env.VITE_USE_MOCK_AI ?? "false"}</code>
        </div>
      </div>
    </div>
  );
}
