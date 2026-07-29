'use client';

import { useState } from 'react';

export default function Chat({ conversationId }: { conversationId: number }) {
  const [message, setMessage] = useState('');
  console.log('--------->conversationId in chat ', conversationId);
  const handleSend = async () => {
    await fetch('/api/messages', {
      method: 'POST',
      body: JSON.stringify({
        conversationId,
        content: message,
      }),
    });

    setMessage('');
  };

  return (
    <div>
      <input value={message} onChange={(e) => setMessage(e.target.value)} />
      <button onClick={handleSend}>Envoyer</button>
    </div>
  );
}
