'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { socket } from '@/lib/socket';
//import { io } from 'socket.io-client';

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
};

type Participant = {
  id: number;
  userId: number;
  user: User;
};

type User = {
  id: number;
  name: string;
  email: string;
  userId: number;
};

export default function Chat({
  conversationId,
  user1Id,
  user2Id,
  currentUser,
}: {
  conversationId: number;
  user1Id: number;
  user2Id: number;
  currentUser?: number | string;
}) {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [contacts, setContacts] = useState<User[]>([]);
  const [conversation, setConversation] = useState<Conversation | null>(null);
  const [onlineUsers, setOnlineUsers] = useState<Array<number>>([]);

  console.log('conversationId in chat ', conversationId);
  console.log('user1Id in chat ', user1Id);
  console.log('user2Id in chat ', user2Id);
  console.log('currentUser in chat ', currentUser);

  const currentUserId = Number(currentUser);

  // 🔥 charger messages + conversation
  useEffect(() => {
    if (!conversationId) return;

    async function fetchData() {
      // messages
      const res = await fetch(`/api/messages?conversationId=${conversationId}`);
      const msgs = await res.json();
      console.log('messages API result =', msgs);
      setMessages(msgs);

      // conversation
      const resConv = await fetch(
        `/api/conversation?conversationId=${conversationId}`,
      );
      const conv = await resConv.json();
      console.log('conversation API result =', conv);
      setConversation(conv);

      // contacts
      const resContacts = await fetch(
        `/api/contact-list?userId=${currentUserId}`,
      );
      const contacts = await resContacts.json();
      console.log('contacts API result =', contacts);
      setContacts(contacts);
    }

    fetchData();

    // 🔥 user connected
    socket.emit('userConnected', currentUserId);

    // 🔥 join room
    socket.emit('joinConversation', conversationId);

    // 🔥 online users
    const handleOnlineUsers = (users: number[]) => {
      console.log('🟢 online users:', users);
      setOnlineUsers(users);
    };

    // 🔥 JOIN ROOM
    //socket.emit("joinConversation", conversationId);
    socket.on('onlineUsers', handleOnlineUsers);
    // 🔥 RECEIVE MESSAGE
    socket.on('newMessage', (msg: Message) => {
      console.log('📩 reçu socket:', msg);

      // éviter doublon
      setMessages((prev) => {
        const exists = prev.find((m) => m.id === msg.id);
        if (exists) return prev;
        return [...prev, msg];
      });
    });

    return () => {
      socket.off('newMessage');
    };
  }, [conversationId, currentUserId]);

  console.log('--contacts-- ', contacts);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const allUsers = contacts.flatMap((contact: any) =>
    contact.participants
      .filter((p: Participant) => p.userId !== currentUserId)
      .map((p: Participant) => p.user),
  );

  console.log('allUsers ---> ', allUsers);

  console.log(
    'conversation.participants[0]?.user?.userId ',
    conversation?.participants[0]?.user.id,
  );
  console.log(
    'conversation.participants[1]?.user?.userId ',
    conversation?.participants[1]?.user.id,
  );
  console.log('----->contact  ===', contacts);

  const otherUser = conversation?.participants.find(
    (p) => p.userId !== currentUserId,
  );
  console.log('otherUser in chat ', otherUser?.user.name);

  const currentChatUser =
    otherUser?.user.id !== user1Id
      ? conversation?.participants[0]?.user
      : conversation?.participants[1]?.user;
  console.log('--->currentChatUser in chat ', currentChatUser?.name);

  const handleRead = async () => {
    console.log(
      '----> handleRead called with conversationId ',
      conversationId,
      ' and currentUserId ',
      currentUserId,
    );
    const res1 = await fetch('/api/isread', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        conversationId: conversationId,
        userId: currentUserId,
      }),
    });
    await res1.json();
  };

  // 🔥 envoyer message
  const handleSend = async () => {
    if (!message) return;

    const res = await fetch('/api/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ conversationId, content: message }),
    });

    const newMsg = await res.json();

    // 1. update UI instant
    setMessages((prev) => [...prev, newMsg]);

    // 2. envoyer socket avec message DB
    socket.emit('sendMessage', newMsg);

    setMessage('');
  };

  return (
    <div className="flex h-screen overflow-hidden">
      {/*<pre>{JSON.stringify(contacts, null, 2)}</pre>*/}
      {/* SIDEBAR */}
      <div className="w-1/4 bg-white border-r border-gray-300">
        <header className="p-4 bg-indigo-600 text-white">
          <div className="text-xl font-semibold">Chat</div>
        </header>
        <div>
          {allUsers.map((p) => {
            const isOnline = onlineUsers.includes(Number(p.id));
            console.log('TEST', p.id, onlineUsers.includes(Number(p.id)));
            console.log(
              'TEST 2 VALUOF',
              typeof p.id,
              typeof Number(p.id),
              onlineUsers.includes(Number(p.id)),
            );

            return (
              <div key={p.id} className="flex items-center p-2">
                {/* Avatar + indicator */}
                <div className="relative mr-3">
                  <div className="w-10 h-10 bg-gray-300 rounded-full" />

                  {/* 🔥 DOT ONLINE */}
                  <span
                    className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                      isOnline ? 'bg-green-500' : 'bg-gray-400'
                    }`}
                  />
                </div>

                <Link
                  href={`/conversation/${currentUserId}/${Number(p.id)}`}
                  className="block"
                >
                  {p.name}
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* CHAT */}
      <div className="flex-1 flex flex-col">
        {/* HEADER */}
        <header className="bg-white p-4 border-b">
          <h1 className="text-xl font-semibold">
            Conversation {conversationId} :{' '}
            {otherUser?.user?.name || 'Loading...'}
          </h1>
        </header>

        {/* MESSAGES */}
        <div className="flex-1 overflow-y-auto p-4">
          {messages.map((msg) => {
            const sender = conversation?.participants.find(
              (p) => p.userId === msg.senderId,
            );
            const isMe = msg.senderId === user1Id;

            const time = new Date(msg.createdAt).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            });
            return (
              <div
                key={msg.id}
                className={`flex mb-4 ${isMe ? 'justify-end' : ''}`}
              >
                {/* 🔥 wrapper vertical */}
                <div className="flex flex-col max-w-xs">
                  {/* NOM */}
                  <span
                    className={`text-xs text-gray-500 mb-1 ${
                      isMe ? 'text-right' : 'text-left'
                    }`}
                  >
                    {sender?.user?.name || 'Unknown'}
                  </span>

                  {/* MESSAGE */}
                  <div
                    className={`p-3 rounded-lg ${
                      isMe
                        ? 'bg-indigo-500 text-white'
                        : 'bg-gray-200 text-gray-800'
                    }`}
                  >
                    {msg.content}
                  </div>
                  {/* HEURE + STATUS */}
                  <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
                    <span>{time}</span>
                    {isMe && <span>{msg.isRead ? '✔✔' : '✔'}</span>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* INPUT */}
        <footer className="p-4 border-t flex">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onFocus={handleRead} // 🔥 marquer comme lu dès que l'utilisateur interagit avec l'input
            className="flex-1 border p-2 rounded"
            placeholder="Type a message..."
          />
          <button
            onClick={handleSend}
            className="ml-2 bg-indigo-500 text-white px-4 rounded"
          >
            Send
          </button>
        </footer>
      </div>
    </div>
  );
}
