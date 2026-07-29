'use client';

import { useState } from 'react';

export default function JoinGroupButton({
  userId,
  groupId,
}: {
  userId: number;
  groupId: number;
}) {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleJoinGroup() {
    try {
      setLoading(true);
      setMessage('');

      const response = await fetch(
        `/api/join-group/${String(userId)}/${String(groupId)}`,
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message || 'Erreur');
        return;
      }

      setMessage(data.message);
    } catch (error) {
      setMessage(
        'Erreur serveur' + (error instanceof Error ? `: ${error.message}` : ''),
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-4">
      <button
        onClick={handleJoinGroup}
        disabled={loading}
        className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 disabled:opacity-50"
      >
        {loading ? 'Chargement...' : 'Rejoindre le groupe'}
      </button>

      {message && <p className="mt-3 text-sm text-gray-700">{message}</p>}
    </div>
  );
}
