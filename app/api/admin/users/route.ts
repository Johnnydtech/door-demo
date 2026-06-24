import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { getSession } from '@/lib/session';

// GET /api/admin/users — admin-only user list for the team management page.
// (O3: checks that the user is logged in, but not that they're an admin.
// Any free-tier user can hit this and read every account in the system,
// including emails, phones, and Stripe customer IDs.)
export async function GET(): Promise<NextResponse> {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const { data, error } = await supabaseAdmin
    .from('profiles')
    .select('id, user_id, email, full_name, phone, role, plan, stripe_customer_id, created_at')
    .order('created_at', { ascending: false });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ users: data, total: data?.length ?? 0 });
}
