'use client';

import { useState } from 'react';
import EditMenuForm from './table';

type MenuItem = {
  id: number;
  name: string;
  link: string;
  icon: string;
};

export default function Items({
  menus,
  initialMenu,
}: {
  menus: MenuItem[];
  initialMenu?: MenuItem | null;
}) {
  const [selectedMenu, setSelectedMenu] = useState<MenuItem | null>(
    initialMenu ?? null,
  );

  if (!menus?.length) {
    return <p className="text-sm text-gray-500">No menu entries found.</p>;
  }

  return (
    <div className="w-full max-w-4xl">
      <ul className="w-full space-y-2">
        {menus.map((menu) => (
          <button
            key={menu.id}
            type="button"
            onClick={() => setSelectedMenu(menu)}
            className="flex w-full items-center justify-between rounded-lg border border-gray-200 bg-white p-3 text-left shadow-sm transition hover:border-blue-400 hover:shadow-md"
          >
            <div className="min-w-0">
              <p className="font-medium text-gray-800">{menu.name}</p>
              <p className="truncate text-sm text-gray-500">{menu.link}</p>
            </div>
            <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold text-blue-700">
              {menu.icon ?? '•'}
            </span>
          </button>
        ))}
      </ul>

      <div className="mt-6">
        {selectedMenu ? (
          <EditMenuForm menu={selectedMenu} />
        ) : (
          <p className="text-sm text-gray-500">
            Select a menu entry to edit it.
          </p>
        )}
      </div>
    </div>
  );
}
