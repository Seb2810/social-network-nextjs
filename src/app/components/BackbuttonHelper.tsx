'use client';

import { useRouter } from 'next/navigation';
import type { MouseEvent, ReactNode } from 'react';

type BackbuttonHelperProps = {
  link: string;
  children?: ReactNode;
  //refresh?: boolean;
  className?: 'text-blue-500';
};

export default function BackbuttonHelper({
  link,
  children = ' ← Retour',
  // refresh = true,
  className = 'text-blue-500',
}: BackbuttonHelperProps) {
  const router = useRouter();

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();

    router.push(link);
    router.refresh();
  };
  /*
    if (href) {
      router.push(href);
    } else {
      router.back();
    }

    if (refresh) {
      router.refresh();
    }
  };
*/
  return (
    <button type="button" className={className} onClick={handleClick}>
      {children}
    </button>
  );
}
