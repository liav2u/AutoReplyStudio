import { FastifyInstance } from 'fastify';
import { prisma } from '../db/prisma.js';

export default async function quotesRoutes(app: FastifyInstance) {
  app.get('/api/quotes', async (req, res) => {
    const userId = (req.query as any).userId as string;
    const data = await prisma.quote.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 100,
    });
    return { data };
  });

  app.post('/api/quotes', async (req, res) => {
    const b = req.body as any;
    const items = b.items || [];
    const subtotal = items.reduce((s: number, it: any) => s + (it.qty * it.unit_price), 0);
    const total = subtotal - (b.discount || 0) + (b.tax || 0);

    const quote = await prisma.quote.create({
      data: {
        userId: b.userId,
        clientName: b.clientName,
        title: b.title || 'Quote',
        items,
        subtotal,
        discount: b.discount || 0,
        tax: b.tax || 0,
        total,
        status: 'draft',
      }
    });
    return { quote };
  });
}
