'use client';

//import { signOut } from "next-auth/react";
import { useRouter } from 'next/navigation';

export default function ActivateButton({ userId }: { userId: string }) {
  const router = useRouter();

  const handleActivate = async () => {
    const isConfirmed = confirm('Etes-vous sûr de vouloir activer ce compte ?');

    if (isConfirmed) {
      const res = await fetch(`/api/activate-user/${Number(userId)}`, {
        method: 'POST',
      });

      console.log('Response from activate API:', res);

      if (!res.ok) {
        alert('Erreur activation');
        return;
      }

      alert('Compte activé');
      // 🔥 déconnexion
      //await signOut({ redirect: false });
      router.refresh();
      //router.push("/actform");
    } else {
      alert('Activation annulée');
    }
  };

  return (
    <button
      onClick={handleActivate}
      className="mb-5 ml-5 p-3 rounded-full w-full font-semibold box-border m-0 text-xs bg-green-500 text-white border border-solid"
    >
      ACTIVER
    </button>
  );
}
