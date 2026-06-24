import { cookies } from 'next/headers';
import { supabase } from './supabase';

export interface Session {
  user: { id: string; email: string };
}

/**
 * Read the current session from the Supabase auth cookie. Returns null when
 * there's no signed-in user.
 */
export async function getSession(): Promise<Session | null> {
  const jar = await cookies();
  const accessToken = jar.get('sb-access-token')?.value;
  if (!accessToken) return null;
  const { data, error } = await supabase.auth.getUser(accessToken);
  if (error || !data?.user) return null;
  return { user: { id: data.user.id, email: data.user.email ?? '' } };
}
