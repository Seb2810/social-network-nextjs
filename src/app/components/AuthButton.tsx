'use client';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { socket } from '@/lib/socket';
import React from 'react';
import Link from 'next/link';

export default function AuthButton() {
  const { data: session, status } = useSession();
  //const userId = session?.user?.id;

  const router = useRouter();

  const handleLogout = async () => {
    if (socket.connected) console.log('socket.io is connected.');

    socket.disconnect(); // Inform the server about disconnection
    try {
      await signOut({ redirect: false });
      router.refresh(); // 🔥 IMPORTANT
    } catch (e) {
      console.error('logout error', e);
    }
  };

  React.useEffect(() => {
    if (session?.user?.id && socket.connected) {
      socket.emit('userConnected', Number(session.user.id));

      console.log('🔥 emit connection to socket.io');
    }
  }, [session]);

  if (status === 'loading') return null;

  if (session?.user?.id) {
    return (
      <button
        onClick={handleLogout}
        className="bg-white hover:bg-gray-100 text-gray-800 font-semibold py-2 px-4 border rounded shadow"
      >
        Logout
      </button>
    );
  }
  return (
    <Link href="/actform">
      <button className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600">
        Login
      </button>
    </Link>
  );
}
