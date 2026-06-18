'use client';

import { useRouter } from 'next/navigation';
import { ReactNode, useEffect } from 'react';

import { useAppSelector } from '@shared/store/hooks';

interface AuthGuardProps {
  children: ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const accessToken = useAppSelector((state) => state.auth.accessToken);
  const isAuthInitialized = useAppSelector(
    (state) => state.auth.isAuthInitialized,
  );

  useEffect(() => {
    if (isAuthInitialized && !accessToken) {
      router.push('/login');
    }
  }, [accessToken, isAuthInitialized, router]);

  if (!isAuthInitialized || !accessToken) {
    return null;
  }

  return children;
}
