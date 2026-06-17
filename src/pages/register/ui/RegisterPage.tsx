import Link from 'next/link';

import { RegisterForm } from '@features/auth-by-credentials';
import { AuthCard } from '@widgets/auth-card';

export function RegisterPage() {
  return (
    <AuthCard
      title="Create account"
      footer={
        <p className="mb-0 text-center">
          Already have an account? <Link href="/login">Sign in</Link>
        </p>
      }
    >
      <RegisterForm />
    </AuthCard>
  );
}
