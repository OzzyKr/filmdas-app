import { Redirect } from 'expo-router';

import { useAuth } from '@/auth/useAuth';

// Launch route — splash is held until status resolves, so `loading`
// renders nothing rather than flashing a screen.
export default function Index() {
  const { status } = useAuth();
  if (status === 'loading') return null;
  return <Redirect href={status === 'authenticated' ? '/home' : '/login'} />;
}
