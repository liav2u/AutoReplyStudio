// src/lib/api.ts

export type Message = {
  id: string;
  userId: string;
  clientName: string;
  channel: string;
  text: string;
  createdAt?: string;
};

export type Quote = {
  id: string;
  clientName: string;
  amount: number;
  status: "draft" | "sent" | "accepted";
  createdAt?: string;
};

export type KPIs = {
  newToday: number;
  autoSent: number;
  quotesCount: number;
  convRate: number; // 0..1
  last7Days: { day: string; count: number }[];
};

const BASE = import.meta.env.VITE_API_URL || "http://localhost:4000";
const USE_MOCK_AI =
  (import.meta.env.VITE_USE_MOCK_AI ?? "false").toLowerCase() === "true";

// Helper: GET בטוח עם נפילה לדאטה מדומה
async function safeGet<T>(url: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Bad status");
    const data = await res.json();
    return (data?.data ?? data ?? fallback) as T;
  } catch {
    return fallback;
  }
}

/** KPIs ללוח הבקרה */
export async function getKpis(): Promise<KPIs> {
  return safeGet<KPIs>(`${BASE}/api/kpis`, {
    newToday: 0,
    autoSent: 1,
    quotesCount: 1,
    convRate: 0.333,
    last7Days: [
      { day: "Oct 14", count: 0 },
      { day: "Oct 16", count: 5 },
      { day: "Oct 18", count: 6 },
      { day: "Oct 20", count: 2 },
      { day: "Oct 22", count: 1 },
      { day: "Oct 24", count: 0 },
      { day: "Oct 26", count: 5 },
    ],
  });
}

/** הודעות נכנסות */
export async function getMessages(userId = "demo-user"): Promise<Message[]> {
  return safeGet<Message[]>(
    `${BASE}/api/messages?userId=${encodeURIComponent(userId)}`,
    [
      {
        id: "m1",
        userId,
        clientName: "שירי כהן",
        channel: "web",
        text: "אפשר הצעת מחיר לעוגת שוקולד לשבת?",
      },
      {
        id: "m2",
        userId,
        clientName: "מאיה לוי",
        channel: "whatsapp",
        text: "יש לך תאריך פנוי ל-1.12?",
      },
    ]
  );
}

/** יצירת תשובה חכמה */
export async function createSmartReply(input: {
  locale: string;
  tone: string;
  businessType: string;
  clientName: string;
  messageText: string;
}): Promise<string> {
  if (USE_MOCK_AI) {
    // תשובה מדומה בזמן פיתוח (ללא OpenAI)
    return `היי ${input.clientName}, תודה! קיבלתי את פנייתך בנושא "${input.messageText}". נחזור עם פרטים ותיאום בהמשך.`;
  }

  try {
    const res = await fetch(`${BASE}/api/test-ai`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
    if (!res.ok) throw new Error("Bad status");
    const data = await res.json();
    return (data?.reply as string) ?? "תודה על הפניה! נחזור בהמשך.";
  } catch {
    return "תודה על הפניה! נחזור בהמשך.";
  }
}

/** הצעות מחיר */
export async function getQuotes(): Promise<Quote[]> {
  return safeGet<Quote[]>(`${BASE}/api/quotes`, [
    {
      id: "q1",
      clientName: "שירי כהן",
      amount: 600,
      status: "sent",
      createdAt: "Oct 20, 12:35 PM",
    },
    {
      id: "q2",
      clientName: "מאיה לוי",
      amount: 2106,
      status: "draft",
      createdAt: "Oct 20, 12:35 PM",
    },
    {
      id: "q3",
      clientName: "דוד אברהם",
      amount: 1300,
      status: "accepted",
      createdAt: "Oct 20, 12:35 PM",
    },
  ]);
}
// --- Recent activity ---

export type RecentItem = {
  id: string;
  title: string;                 // שם לקוח/כותרת
  status: "sent" | "draft" | "accepted";
  amount: number;
  time: string;                  // טקסט להצגה (למשל "Oct 20, 12:35 PM")
};

export async function getRecent(): Promise<RecentItem[]> {
  try {
    const res = await fetch(`${BASE}/api/recent`);
    if (!res.ok) throw new Error("Failed");
    const data = await res.json();
    return data.data || [];
  } catch {
    // Mock fallback אם אין עדיין endpoint בשרת
    return [
      { id: "r1", title: "שירי כהן",  status: "sent",     amount: 600,  time: "Oct 20, 12:35 PM" },
      { id: "r2", title: "מאיה לוי",  status: "draft",    amount: 2106, time: "Oct 20, 12:35 PM" },
      { id: "r3", title: "דוד אברהם", status: "accepted", amount: 1300, time: "Oct 20, 12:35 PM" },
    ];
  }
}
