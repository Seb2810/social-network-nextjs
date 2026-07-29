'use client';

import { useRouter } from 'next/navigation';

export default function DeletePostButton({ id }: { id: number }) {
  //const router = useRouter();
  const router = useRouter();
  const handleDelete = async () => {
    const isConfirmed = confirm('Etes-vous sûr de vouloir supprimer ce post ?');

    if (isConfirmed) {
      const res = await fetch(`/api/delete-post/${id}`, {
        method: 'DELETE',
      });

      console.log('Response from delete API:', res);

      if (!res.ok) {
        alert('Erreur suppression');
        return;
      }

      alert('Post supprimé');

      router.refresh(); // rafraîchit la page pour afficher les changements
      // router.back();
    } else {
      alert('Suppression annulée');
    }
  };

  return (
    <button
      onClick={handleDelete}
      className="mt-2 mb-7  p-3  w-32 h-10
    box-border m-0 text-md text-red-800"
    >
      💥 Delete
    </button>
  );
}
