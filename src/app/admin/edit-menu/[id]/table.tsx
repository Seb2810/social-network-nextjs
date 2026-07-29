'use client';

import { useEffect, useState } from 'react';
import { updateMenu } from '@/src/app/datas/data';

type Menu = {
  id: number;
  name: string;
  link: string;
  icon: string;
};

export default function EditMenuForm({
  menu,
}: {
  menu: Menu | null | undefined;
}) {
  const safeMenu = menu ?? { id: 0, name: '', link: '', icon: '' };

  const [name, setName] = useState(safeMenu.name);
  const [link, setLink] = useState(safeMenu.link);
  const [icon, setIcon] = useState(safeMenu.icon);

  useEffect(() => {
    setName(safeMenu.name);
    setLink(safeMenu.link);
    setIcon(safeMenu.icon);
  }, [safeMenu.id, safeMenu.name, safeMenu.link, safeMenu.icon]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!safeMenu.id) {
      alert('Please select a menu entry first.');
      return;
    }

    await updateMenu(safeMenu.id, name, link, icon);

    alert('Menu mis à jour');
  }

  return (
    <div className="bg-transparent shadow-none rounded-xl mx-auto p-6 w-full md:w-1/2">
      <h1 className="text-xl font-bold text-gray-800 max-w-sm mx-auto tracking-tight mb-4">
        Update article {safeMenu?.id}
      </h1>
      <p className="mt-1 font-normal text-gray-600 max-w-sm mx-auto tracking-tight mb-6">
        From :{safeMenu?.name}
      </p>
      <form onSubmit={handleSubmit} className="max-w-sm mx-auto">
        <div className="mb-5">
          <label
            htmlFor="title"
            className="block mb-2.5 text-lg font-medium text-heading"
          >
            Menu name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            id="title"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            required
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="link"
            className="block mb-2.5 text-lg font-medium text-heading"
          >
            Menu Link
          </label>
          <input
            value={link}
            onChange={(e) => setLink(e.target.value)}
            type="text"
            id="link"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            required
          />
        </div>
        <div className="mb-5">
          <label
            htmlFor="icon"
            className="block mb-2.5 text-lg font-medium text-heading"
          >
            Menu Icon
          </label>
          <input
            value={icon}
            onChange={(e) => setIcon(e.target.value)}
            type="text"
            id="icon"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            required
          />
        </div>

        <button
          type="submit"
          className="text-white bg-blue-500 box-border border border-transparent hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
