'use client';

import { signOut } from 'next-auth/react';
//import { signOut } from "next-auth/react";
import { useRouter } from 'next/navigation';

export default function UserDeleteButton({ userId }: { userId: string }) {
  const router = useRouter();

  const handleDelete = async () => {
    const isConfirmed = confirm(
      'Etes-vous sûr de vouloir suspendre ce compte ?',
    );

    if (isConfirmed) {
      const res = await fetch(`/api/fromuser-delete/${userId}`, {
        method: 'DELETE',
      });

      console.log('Response from delete API:', res);

      if (!res.ok) {
        alert('Erreur suppression');
        return;
      }

      alert('Compte suspendu');
      // 🔥 déconnexion
      await signOut({ redirect: false });
      // router.refresh();
      router.push('/actform');
    } else {
      alert('Suppression annulée');
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="mb-5 ml-5 p-3 rounded-full  font-semibold box-border m-0 text-xs bg-red-500 text-white border border-solid"
    >
      Supprimer
    </button>
  );
}
