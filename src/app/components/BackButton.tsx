'use client';
import { useRouter } from 'next/navigation';

export default function BackButton() {
  const router = useRouter();

  return (
    <button className="text-blue-500" onClick={() => router.back()}>
      ← Retour
    </button>
  );
}
