import { useEffect, useState } from "react";
import type { Message } from "../lib/api";
import { getMessages, createSmartReply } from "../lib/api";

export default function Messages() {
  const [items, setItems] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getMessages("demo-user").then(setItems);
  }, []);

  const handleReply = async (m: Message) => {
    setLoading(true);
    try {
      const reply = await createSmartReply({
        locale: "he",
        tone: "Warm & Friendly",
        businessType: "cakes",
        clientName: m.clientName,
        messageText: m.text,
      });
      alert(`AI מענה:\n\n${reply}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">הודעות</h1>

      <ul className="space-y-3">
        {items.map((m) => (
          <li key={m.id} className="card flex items-start justify-between gap-4">
            <div>
              <div className="font-semibold">{m.clientName}</div>
              <div className="text-slate-500 text-sm">{m.channel}</div>
              <div className="mt-2">{m.text}</div>
            </div>
            <button
              disabled={loading}
              onClick={() => handleReply(m)}
              className="btn"
            >
              צור מענה חכם
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
