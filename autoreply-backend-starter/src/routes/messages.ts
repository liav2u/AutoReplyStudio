import { FastifyInstance } from 'fastify';
import { prisma } from '../db/client.js';
import { generateSmartReply } from '../services/openai.js'; // זה הקובץ שכבר יצרת

export default async function messagesRoutes(app: FastifyInstance) {
  // יצירת הודעה וקבלת תשובת AI
  app.post('/api/messages', async (req, reply) => {
    try {
      const body = (req.body as any) || {};
      const userId = body.userId ?? 'demo-user'; // בינתיים משתמש דמו

      // 1) שומרים את ההודעה הנכנסת
      const msg = await prisma.message.create({
        data: {
          userId,
          clientId: body.clientId ?? null,
          clientName: body.clientName ?? 'לקוח/ה',
          channel: body.channel ?? 'web',
          messageText: body.messageText ?? '',
          status: 'new',
        },
      });

      // 2) מפעילים את ה-AI (או MOCK לפי .env)
      const aiReply = await generateSmartReply({
        locale: body.locale ?? 'he',
        tone: body.tone ?? 'Warm & Friendly',
        businessType: body.businessType ?? 'general',
        clientName: body.clientName ?? 'לקוח/ה',
        messageText: body.messageText ?? '',
      });

      // 3) מעדכנים את ההודעה עם התשובה + סטטוס
      const updated = await prisma.message.update({
        where: { id: msg.id },
        data: { replyText: aiReply, status: 'replied' },
      });

      return reply.send({ ok: true, message: updated });
    } catch (err: any) {
      req.log.error(err);
      return reply.code(500).send({ ok: false, error: err.message ?? 'server error' });
    }
  });

  // רשימת הודעות אחרונות
  app.get('/api/messages', async (req, reply) => {
    const userId = (req.query as any).userId ?? 'demo-user';
    const items = await prisma.message.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });
    return reply.send({ ok: true, items });
  });
}
