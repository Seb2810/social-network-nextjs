'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

type EditButtonProps = {
  id: number;
  activate: boolean;
};

export default function EditButtonGpe({ id, activate }: EditButtonProps) {
  console.log('id --', id);
  console.log('activate :', activate);

  const router = useRouter();

  const [loading, setLoading] = useState<boolean>(false);

  async function handleClick(activate: boolean) {
    setLoading(true);

    try {
      const endpoint = activate
        ? `/api/disactive/${id}`
        : `/api/activate/${id}`;

      const response = await fetch(endpoint, {
        method: 'POST',

        body: JSON.stringify({ id }),
      });

      const data = await response.json();

      console.log(data);
      setLoading(false);
      router.refresh();
    } catch (error) {
      console.error(error);
    }
  }

  if (loading === true) {
    return (
      <button
        className="
        rounded-md
        bg-blue-600
        px-3
        py-1
        text-white
        text-sm
        hover:bg-blue-700
      "
      >
        Loading...
      </button>
    );
  } else {
    return (
      <button
        onClick={() => handleClick(activate)}
        className="
        rounded-md
        bg-blue-600
        px-3
        py-1
        text-white
        hover:bg-blue-700
      "
      >
        Modifier
      </button>
    );
  }
}
