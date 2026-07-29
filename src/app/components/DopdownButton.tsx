'use client';

import { useState } from 'react';

export default function DropdownMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative inline-block lg:ml-20 ml-8 mt-5">
      {/* bouton */}
      <button
        onClick={() => setOpen(!open)}
        className="
          rounded-md
          bg-blue-600
          px-4
          py-2
          text-white
        "
      >
        Sort Articles
      </button>

      {/* menu */}
      {open && (
        <div
          className="
            absolute
            mt-2
            w-48
            rounded-md
            border
            bg-white
            shadow-lg
          "
        >
          <a
            href={`${process.env.NEXT_PUBLIC_SITE_URL}/articles/1/title/asc`}
            className="
              block
              px-4
              py-2
              hover:bg-gray-100
              text-black
            "
          >
            Title A-Z
          </a>

          <a
            href={`${process.env.NEXT_PUBLIC_SITE_URL}/articles/1/title/desc`}
            className="
              block
              px-4
              py-2
              hover:bg-gray-100
              text-black
            "
          >
            Title Z-A
          </a>

          <a
            href={`${process.env.NEXT_PUBLIC_SITE_URL}/articles/1/id/asc`}
            className="
              block
              px-4
              py-2
              hover:bg-gray-100
              text-black
            "
          >
            Anciens
          </a>

          <a
            href={`${process.env.NEXT_PUBLIC_SITE_URL}/articles/1/id/desc`}
            className="
              block
              px-4
              py-2
              hover:bg-gray-100
              text-black
            "
          >
            Recents
          </a>
        </div>
      )}
    </div>
  );
}
