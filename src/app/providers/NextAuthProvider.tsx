'use client';

import { SessionProvider } from 'next-auth/react';
import { ReactNode } from 'react';
import NavbarSimple from '@/src/app/components/Menu';

export default function NextAuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <SessionProvider>
        <NavbarSimple>{children}</NavbarSimple>
      </SessionProvider>
    </>
  );
}
