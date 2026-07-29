'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { socket } from '@/lib/socket';

type SocketContextType = {
  onlineUsers: number[];
};

const SocketContext = createContext<SocketContextType>({
  onlineUsers: [],
});

export function SocketProvider({
  children,
  userId,
}: {
  children: React.ReactNode;
  userId: number;
}) {
  const [onlineUsers, setOnlineUsers] = useState<number[]>([]);

  useEffect(() => {
    if (!userId) return;

    socket.emit('userConnected', userId);

    const handleOnlineUsers = (users: number[]) => {
      //console.log("🟢 global online users:", users);
      setOnlineUsers(users);
    };

    socket.on('onlineUsers', handleOnlineUsers);

    return () => {
      socket.off('onlineUsers', handleOnlineUsers);
    };
  }, [userId]);

  return (
    <SocketContext.Provider value={{ onlineUsers }}>
      {children}
    </SocketContext.Provider>
  );
}

export const useSocketUsers = () => useContext(SocketContext);
