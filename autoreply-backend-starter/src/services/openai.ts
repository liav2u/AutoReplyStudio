import OpenAI from "openai";

const USE_MOCK =
  (process.env.USE_MOCK_AI ?? "").toLowerCase() === "true";

const client = !USE_MOCK
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY! })
  : (null as any);

export async function generateSmartReply(params: {
  locale?: string;
  tone?: string;
  businessType?: string;
  brandColor?: string;
  messageText: string;
  clientName?: string;
}) {
  // --- MOCK FIRST: לא נוגעים ב-OpenAI כשדגל המוק דלוק ---
  if (USE_MOCK) {
    const {
      locale = "he",
      tone = "Warm & Friendly",
      businessType = "general",
      messageText,
      clientName = "הלקוח/ה",
    } = params;

    // תשובת דמה פשוטה (תוכל לשפר כרצונך)
    return `היי ${clientName}! קיבלתי: "${messageText}". 
נשמח להציע הצעת מחיר בתחום ${businessType}. 
איך נמשיך?`;
  }

  // אם לא במוק – נדרש מפתח תקין
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("Missing OPENAI_API_KEY");
  }

  const {
    locale = "he",
    tone = "Warm & Friendly",
    businessType = "general",
    messageText,
    clientName = "הלקוח/ה",
  } = params;

  const system = `
את/ה עוזר/ת אישי/ת שנותן/ת תשובות קצרות, ידידותיות ומדויקות ללקוחות.
עסק: ${businessType}. טון דיבור: ${tone}. שפה: ${locale}.
בלי אימוג'ים ובלי סלנג כבד, עד 3–4 משפטים.
`.trim();

  const user = `
שם הלקוח: ${clientName}
הודעת הלקוח: """${messageText}"""
השב/י רק את התשובה ללקוח, בלי הסברים.
`.trim();

  const resp = await client.responses.create({
    model: "gpt-4.1-mini",
    input: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
  });

  const text =
    resp.output_text?.trim() ||
    (resp.output?.[0]?.content?.[0] as any)?.text?.trim() ||
    "תודה על הפנייה! נחזור אליך בהמשך.";

  return text;
}
