'use client';

import { useRouter } from 'next/navigation';
import type { MouseEvent, ReactNode } from 'react';

type BackbuttonHelperProps = {
  href?: string;
  children?: ReactNode;
  refresh?: boolean;
  className?: string;
};

export default function BackbuttonHelper({
  href,
  children = '← Retour',
  refresh = false,
  className = 'text-blue-500',
}: BackbuttonHelperProps) {
  const router = useRouter();

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();

    if (href) {
      router.push(href);
    } else {
      router.back();
    }

    if (refresh) {
      router.refresh();
    }
  };

  return (
    <button type="button" className={className} onClick={handleClick}>
      {children}
    </button>
  );
}
