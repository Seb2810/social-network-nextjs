/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useState } from 'react';
import Chat from './chat';
//import { useRouter } from "next/navigation";

export default function Conversation({
  user1Id,
  user2Id,
  currentUser,
}: {
  user1Id: number;
  user2Id: number;
  currentUser?: number | string;
}) {
  //const router = useRouter();
  console.log('user1Id ', user1Id);
  console.log('user2Id ', user2Id);
  console.log('currentUser ', currentUser);

  const [conversation, setConversation] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function initConversation() {
      const res = await fetch('/api/conversation', {
        method: 'POST',
        body: JSON.stringify({ user1Id, user2Id }),
      });

      const data = await res.json();
      console.log('conversation API result =', data);
      setConversation(data);

      setLoading(false);
    }

    initConversation(); // 🔥 très important
  }, [user1Id, user2Id]); // 🔥 ici (en dehors de la fonction)

  console.log('conversation state =', conversation);

  if (loading) return <div>Loading...</div>;

  if (!conversation?.id) {
    return (
      <div className="p-4">
        <p>La conversation n&apos;a pas pu être chargée.</p>

        <button
          onClick={() => window.location.reload()}
          className="mt-2 px-4 py-2 bg-blue-500 text-white rounded"
        >
          Recharger la page
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-screen mt-10">
      <Chat
        conversationId={conversation.id}
        user1Id={user1Id}
        user2Id={user2Id}
        currentUser={currentUser}
      />
    </div>
  );
}
