import 'dotenv/config';
import Fastify from 'fastify';
import sensible from '@fastify/sensible';
import cors from '@fastify/cors';
import formbody from '@fastify/formbody';

// שים לב ל-.js בסוף (ESM)
import { generateSmartReply } from './services/openai.js';

const app = Fastify({ logger: true });

await app.register(sensible);
await app.register(cors, { origin: true, credentials: true });
await app.register(formbody);

app.get('/ping', async (_req, reply) => reply.send({ ok: true }));

app.post('/api/test-ai', async (req, reply) => {
  try {
    const body = (req.body as any) || {};
    const text = await generateSmartReply({
      locale: body.locale ?? 'he',
      tone: body.tone ?? 'Warm & Friendly',
      businessType: body.businessType ?? 'cakes',
      clientName: body.clientName ?? 'שירי כהן',
      messageText: body.messageText ?? 'אפשר הצעת מחיר לעוגת שוקולד לשבת?'
    });
    return reply.send({ reply: text });
  } catch (err: any) {
    req.log.error(err);
    return reply.code(500).send({ error: err.message ?? 'AI error' });
  }
});

const PORT = Number(process.env.PORT ?? 4000);
await app.listen({ port: PORT, host: '0.0.0.0' });
app.log.info(`Server running on http://localhost:${PORT}`);
