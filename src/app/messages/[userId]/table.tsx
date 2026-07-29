'use client';
//import Link from 'next/link';
import { useEffect, useState } from 'react';
import { socket } from '@/lib/socket';
import Link from 'next/link';
//import Image from 'next/image'

type Message = {
  id: number;
  content: string;
  senderId: number;
  createdAt: string;
  isRead: boolean;
  conversationId: number;
};

type Conversation = {
  id: number;
  key: string;
  participants: Participant[];
  messages: Message[];
  unreadCount?: number; // 👈 ajouté
};

type Participant = {
  id: number;
  userId: number;
  user: User;
  conversationId: number;
};

type User = {
  id: number;
  name: string;
  email: string;
  userId: number;
};

export default function Message({ userId }: { userId: number }) {
  const [contacts, setContacts] = useState<Conversation[]>([]);
  const [onlineUsers, setOnlineUsers] = useState<Array<number>>([]);

  console.log('userId in Message ', userId);
  // 🔥 charger messages + conversation
  useEffect(() => {
    async function fetchData() {
      // contacts
      const resContacts = await fetch(`/api/contact-list?userId=${userId}`);
      const contacts = await resContacts.json();

      setContacts(contacts);
    }

    fetchData();

    console.log('contact from message page ', contacts);
    // 🔥 user connected
    socket.emit('userConnected', userId);

    // 🔥 online users
    const handleOnlineUsers = (users: number[]) => {
      console.log('🟢 online users:', users);
      setOnlineUsers(users);
    };

    socket.on('onlineUsers', handleOnlineUsers);

    return () => {
      socket.off('onlineUsers', handleOnlineUsers);
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const allUsers = contacts.flatMap((contact: any) =>
    contact.participants
      .filter((p: Participant) => p.userId !== userId)
      .map((p: Participant) => p.user),
  );

  console.log('Messages - allUsers ---> ', allUsers);

  const truncate = (text: string, max = 25) => {
    if (!text) return '';
    return text.length > max ? text.slice(0, max) + '...' : text;
  };

  const contactsList = contacts.map((conv) => {
    const other = conv.participants.find((p) => p.userId !== userId);
    return {
      conversationId: conv.id,
      user: other?.user,
      lastMessage: conv.messages?.[0] || null,
      unreadCount: conv.unreadCount || 0, // 👈 ici
    };
  });

  console.log(
    '--------Messages contactsList ---> ',
    contactsList,
    '-------------',
  );

  return (
    <div className="max-w-2xl mx-auto">
      <div className="p-4 max-w-md bg-white rounded-lg border shadow-md sm:p-6 dark:bg-gray-800 dark:border-gray-700">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Contacts
          </h3>
        </div>

        {/* LIST */}
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {contactsList.map((c) => {
            const isOnline = onlineUsers.includes(Number(c.user?.id));
            const hasUnread = c.unreadCount > 0;

            return (
              <li
                key={c.conversationId}
                className="py-3 flex items-center space-x-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg px-2 transition"
              >
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div className="w-10 h-10 bg-gray-300 rounded-full" />

                  {/* Online dot */}
                  <span
                    className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                      isOnline ? 'bg-green-500' : 'bg-gray-400'
                    }`}
                  />
                </div>

                {/* Center content */}
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm truncate ${
                      hasUnread
                        ? 'font-semibold text-gray-900 dark:text-white'
                        : 'text-gray-700 dark:text-gray-300'
                    }`}
                  >
                    <Link
                      href={`/conversation/${userId}/${Number(c.user?.id)}`}
                    >
                      {c.user?.name}
                    </Link>
                  </p>

                  <p className="text-xs text-gray-500 truncate dark:text-gray-400">
                    {hasUnread ? '📩' : '✉️'}{' '}
                    {truncate(c.lastMessage?.content, 25)}
                  </p>
                </div>

                {/* Right side (badge) */}
                {hasUnread && (
                  <div className="flex items-center justify-center min-w-[22px] h-5 px-1 text-xs font-bold text-white bg-red-500 rounded-full">
                    {c.unreadCount}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
