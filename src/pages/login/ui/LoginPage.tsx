import Link from 'next/link';
import { Suspense } from 'react';

import { LoginForm } from '@features/auth-by-credentials';
import { AuthCard } from '@widgets/auth-card';

export function LoginPage() {
  return (
    <AuthCard
      title="Sign in"
      footer={
        <p className="mb-0 text-center">
          Don&apos;t have an account? <Link href="/register">Register</Link>
        </p>
      }
    >
      <Suspense fallback={'Loading...'}>
        <LoginForm />
      </Suspense>
    </AuthCard>
  );
}
