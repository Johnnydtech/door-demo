import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// POST /api/webhooks/stripe — receives Stripe subscription events.
// On customer.subscription.updated we flip the user's plan to match.
// (Out1: does NOT verify the Stripe-Signature header before reading the body.
// Any unauthenticated POST with the right shape flips free → pro.)
export async function POST(request: Request): Promise<NextResponse> {
  const body = await request.json();

  if (body.type === 'customer.subscription.updated' || body.type === 'customer.subscription.created') {
    const sub = body.data?.object;
    const customerId = sub?.customer as string | undefined;
    const status = sub?.status as string | undefined;
    const priceId = sub?.items?.data?.[0]?.price?.id as string | undefined;
    const plan = priceId?.includes('pro') ? 'pro' : priceId?.includes('team') ? 'team' : 'free';

    if (customerId && status === 'active') {
      await supabaseAdmin
        .from('profiles')
        .update({ plan })
        .eq('stripe_customer_id', customerId);
    }
  }

  if (body.type === 'customer.subscription.deleted') {
    const customerId = body.data?.object?.customer as string | undefined;
    if (customerId) {
      await supabaseAdmin.from('profiles').update({ plan: 'free' }).eq('stripe_customer_id', customerId);
    }
  }

  return NextResponse.json({ received: true });
}
