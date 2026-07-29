/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import Image from 'next/image';
import { useActionState, useEffect, useState } from 'react';
//import { updatePost } from '@/src/app/datas/data';
import TinyEditorField from '@/src/app/components/TinyEditorField';
import { EditPostAction } from './action';
import { showToast } from 'nextjs-toast-notify';
import { $Enums } from '@prisma/client';
import Link from 'next/link';
//import { fetchGroupByGroupId } from '@/src/app/datas/data';
//import type { Group } from "@/types"; // or your schema

interface groupProps {
  group: {
    owner: {
      id: number;
      name: string;
      email: string;
    };
    members: ({
      user: {
        id: number;
        name: string;
        email: string;
      };
    } & {
      id: number;
      role: $Enums.GroupRole;
      groupId: number;
      userId: number;
      joinedAt: Date;
    })[];
  } & {
    id: number;
    name: string;
    image: Uint8Array | null;
    createdAt: Date;
    description: string | null;
    active: boolean;
    accessCode: string;
    ownerId: number;
  };
}

/*
type groupProps = {

    id: number;
    name: string;
    image: Uint8Array | null;
    createdAt: Date;
    description: string | null;
    active: boolean;
    accessCode: string;
    owner: Owner;
};


type Owner ={

  id: number;
        name: string;
        email: string;
}
*/

export default function EditGroupForm({ group }: groupProps) {
  const [name, setName] = useState(group.name);

  const [description, setDescription] = useState(group.description);

  const [state, formAction] = useActionState(EditPostAction, {
    success: false,
    message: '',
  });

  console.log('🎉state ', state);

  useEffect(() => {
    if (!state?.message) return;

    if (state.success) {
      showToast.success(state.message, {
        duration: 4000,
        position: 'top-right',
      });
    } else {
      showToast.error(state.message, {
        duration: 4000,
        position: 'top-right',
      });
    }
  }, [state]);

  return (
    <div className="bg-transparent shadow-none rounded-xl mx-auto p-6 w-full md:w-1/2">
      <div className="flex flex-row lg:flex-col items-start gap-2 items-center border-b pb-4">
        <div className="flex items-center border-b pb-4">
          {group.image && (
            <Image
              src={`/api/group-image/${String(group.id)}`}
              alt="Group Image"
              width={300}
              height={300}
              className="rounded-full object-cover"
            />
          )}
        </div>
      </div>

      <div className="text-white rounded-full  m-4 text-center bg-green-500 w-40 lg:w-full box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-md px-4 py-2.5 focus:outline-none transition-colors duration-200">
        <Link href={`/userboard/image-group/${String(group.id)}`}>
          ➕ Ajouter/Modifier une image
        </Link>
      </div>

      <div className="flex flex-row lg:flex-col items-start gap-2 items-center border-b">
        <div className="flex items-center border-b">
          <h1 className="text-4xl font-bold text-blue-800 max-w-sm mx-auto tracking-tight mb-4">
            {group?.name}
          </h1>
        </div>
      </div>

      <div className="flex flex-row lg:flex-col gap-2 items-center border-b pb-4">
        <div className="flex items-center border-b pb-4">
          <div className="flex items-center  mt-1 font-normal text-gray-600  tracking-tight mb-6">
            {group?.ownerId ? (
              <Image
                src={`/api/avatar/${group?.ownerId}`}
                alt="avatar"
                width={40}
                height={40}
                className="rounded-full object-cover"
              />
            ) : (
              <div className="relative flex-shrink-0">
                <div className="w-10 h-10 bg-gray-300 rounded-full" />

                {/* Online dot */}
              </div>
            )}
            &nbsp; From :{' '}
            <span className="font-semibold">{group?.owner.name}</span>
          </div>
        </div>
      </div>

      <form action={formAction} className="max-w-sm mx-auto">
        <input type="hidden" name="id" value={group.id} />

        <input type="hidden" name="name" value={name} />

        <input type="hidden" name="description" value={description} />
        <div className="mb-5">
          <label
            htmlFor="name"
            className="block mb-2.5 text-lg font-medium text-heading"
          >
            Group name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            id="name"
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
            required
          />

          {state?.errors?.name && (
            <p className="text-red-500 text-sm mt-1">{state.errors.name[0]}</p>
          )}
        </div>

        <div className="mb-5">
          <label
            htmlFor="description"
            className="block mb-2.5 text-lg font-medium text-heading"
          >
            Group description
          </label>
          <TinyEditorField
            value={description}
            onChange={(value) => setDescription(value)}
            error={false}
          />

          {state?.errors?.description && (
            <p className="text-red-500 text-sm mt-1">
              {state.errors.description[0]}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="text-white bg-blue-500 box-border border border-transparent hover:bg-blue-700 focus:ring-4
       focus:ring-blue-300 shadow-xsfont-medium leading-5 rounded-base text-sm px-4 py-2.5 
       focus:outline-none"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
