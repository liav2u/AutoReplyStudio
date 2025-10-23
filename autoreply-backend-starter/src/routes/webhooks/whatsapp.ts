import { FastifyInstance } from 'fastify';
import { prisma } from '../../db/prisma.js';
import { ENV } from '../../env.js';

export default async function whatsappWebhook(app: FastifyInstance) {
  // Verification (GET)
  app.get('/webhooks/whatsapp', async (req, res) => {
    const q = req.query as any;
    const mode = q['hub.mode'];
    const token = q['hub.verify_token'];
    const challenge = q['hub.challenge'];
    if (mode === 'subscribe' && token === ENV.WHATSAPP_VERIFY_TOKEN) {
      return res.code(200).send(challenge);
    }
    return res.code(403).send('Forbidden');
  });

  // Receive messages (POST)
  app.post('/webhooks/whatsapp', async (req, res) => {
    // Note: shape depends on Meta Cloud API
    const body: any = req.body;
    try {
      const entry = body.entry?.[0];
      const changes = entry?.changes?.[0];
      const value = changes?.value;
      const message = value?.messages?.[0];
      const contact = value?.contacts?.[0];
      if (message?.type === 'text') {
        const from = message.from; // phone
        const text = message.text?.body || '';
        const name = contact?.profile?.name || from;
        const userId = value?.metadata?.display_phone_number || 'demo-user'; // Map to your user

        await prisma.message.create({
          data: {
            userId,
            clientName: name,
            channel: 'whatsapp',
            messageText: text,
            status: 'new',
          }
        });
      }
      return { ok: true };
    } catch (e) {
      app.log.error(e);
      return res.code(200).send({ ok: true }); // Always 200 to avoid retries storm
    }
  });
}
