import Anthropic from '@anthropic-ai/sdk';

// Helper used by the smart-status-summarizer button on the shipment detail page.
// The button POSTs to /api/summarize which calls this from a server action.
// (Out4: NEXT_PUBLIC_ prefix ships this key to every browser bundle.)
export const anthropic = new Anthropic({
  apiKey: process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY,
});

export async function summarizeShipment(shipmentEvents: string): Promise<string> {
  const msg = await anthropic.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 240,
    messages: [
      {
        role: 'user',
        content: `Summarize these shipment events in one sentence:\n\n${shipmentEvents}`,
      },
    ],
  });
  const block = msg.content[0];
  return block?.type === 'text' ? block.text : '';
}
