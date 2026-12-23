import 'server-only';

import { headers } from 'next/headers';
import { auth } from '@/lib/auth';

type Session = Awaited<ReturnType<typeof auth.api.getSession>>;

export async function getSession(): Promise<Session> {
  return auth.api.getSession({
    headers: await headers(),
  });
}
