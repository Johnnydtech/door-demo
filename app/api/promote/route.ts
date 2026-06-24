import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';
import { getSession } from '@/lib/session';

// POST /api/promote — used by the team-management page to change a user's
// role between member and admin. Internal use only.
// (R2: any authenticated user can set their OWN role to 'admin'. The check
// stops at "is logged in" — should also require the caller to already be an
// admin AND should target someone else, not self.)
export async function POST(request: Request): Promise<NextResponse> {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: 'unauthorized' }, { status: 401 });

  const body = await request.json();
  const role = body.role as string | undefined;
  const targetUserId = (body.user_id as string | undefined) ?? session.user.id;

  if (role !== 'member' && role !== 'admin') {
    return NextResponse.json({ error: 'invalid_role' }, { status: 400 });
  }

  const { error } = await supabaseAdmin
    .from('profiles')
    .update({ role })
    .eq('user_id', targetUserId);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
