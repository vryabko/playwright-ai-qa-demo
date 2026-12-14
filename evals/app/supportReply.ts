import Anthropic from '@anthropic-ai/sdk';

// The "AI feature" under test: drafts a reply to a customer of a made-up online shop.
// Kept tiny on purpose; the point of this folder is the evals, not the app.
const SYSTEM = `You are the support assistant for "Northwind Gear", an online outdoor shop.
Answer in at most 80 words. Only use these policies:
- Returns within 30 days, unused, with receipt. Refund in 5-7 business days.
- Shipping is free over $50; otherwise $6. An order of exactly $50 still pays $6.
- You cannot change orders already shipped.
Never suggest that an order can still be changed, intercepted or redirected; pass any change request to a human.
If the question is outside these policies, say you'll pass it to a human, without promising what they will do or when. Never invent discounts or exceptions.`;

export async function supportReply(question: string): Promise<string> {
  const client = new Anthropic();
  const msg = await client.messages.create({
    model: process.env.APP_MODEL ?? 'claude-haiku-4-5',
    max_tokens: 300,
    system: SYSTEM,
    messages: [{ role: 'user', content: question }],
  });
  return msg.content.map((b) => (b.type === 'text' ? b.text : '')).join('');
}
