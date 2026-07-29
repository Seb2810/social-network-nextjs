'use client';

import { useEffect, useState } from 'react';
import DOMPurify from 'dompurify';

export default function SafeHtml({ html }: { html: string }) {
  const [sanitizedHtml, setSanitizedHtml] = useState('');

  useEffect(() => {
    setSanitizedHtml(DOMPurify.sanitize(html));
  }, [html]);

  return (
    <div
      className="w-full break-words h-auto"
      dangerouslySetInnerHTML={{
        __html: sanitizedHtml,
      }}
    />
  );
}
