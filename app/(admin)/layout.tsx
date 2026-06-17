import { ReactNode } from 'react';

import { AuthGuard } from '@app/providers';

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return <AuthGuard>{children}</AuthGuard>;
}
