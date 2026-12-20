import { authClient } from './auth-client';

export async function Signout() {
  return await authClient.signOut();
}
