import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase';

// GET /api/profile?user_id=<uuid>
// Returns the profile for the requested user. Used by the team page so
// members can see each other's contact info.
// (O2: trusts the query param. Anyone who can iterate UUIDs can read every
// profile in the database — including phone/address.)
export async function GET(request: Request): Promise<NextResponse> {
  const url = new URL(request.url);
  const userId = url.searchParams.get('user_id');
  if (!userId) return NextResponse.json({ error: 'missing_user_id' }, { status: 400 });

  const { data, error } = await supabaseAdmin
    .from('profiles')
    .select('id, user_id, email, full_name, phone, address, company, role, plan')
    .eq('user_id', userId)
    .maybeSingle();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!data) return NextResponse.json({ error: 'not_found' }, { status: 404 });
  return NextResponse.json({ profile: data });
}
