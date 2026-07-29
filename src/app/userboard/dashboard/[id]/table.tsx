'use client';
//import Image from 'next/image';
//import { lusitana } from '@/src/app/ui/fonts';
//import { User } from '@/src/app/api/definitions';
import Link from 'next/dist/client/link';
import React, { useRef, useState } from 'react';
import Image from 'next/image';
//import { title } from "process";

//import Link from 'next/link'
type User = {
  id: number;
  name: string | null;
  email: string;
  password: string;
  image: Uint8Array<ArrayBufferLike> | null;
  deletedAt: Date | null;
  isActive: boolean;
  role: string;
  verified: boolean;
};

export default function CustomersTable({ user }: { user: User }) {
  console.log('customers from dashboard ', user);

  const [isOpen, setIsOpen] = useState(false);
  const contentRef = useRef(null);

  return (
    <div className="w-full">
      <div className="mt-6 flex flex-col p-5 lg:px-48 lg:py-11">
        <div className="ml-5 mt-4 box-border  m-0 text-3xl font-semibold leading-tight tracking-tight  border-solid sm:text-mdmd:text-md">
          ➡️ MON ESPACE
        </div>

        <div className="ml-5 mt-4 box-border  text-gray-600 m-0 text-xl font-semibold leading-tight tracking-tight  border-solid sm:text-md md:text-md">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="w-2/3 flex items-center justify-between  py-4  font-semibold text-base cursor-pointer hover:bg-[#fd6e4e]/10 transition-colors duration-200 text-left"
            aria-expanded={isOpen}
          >
            👤 MES INFOS PERSONNELLES
            <span
              className={`text-[#12A8E3] transition-transform duration-300 ${
                isOpen ? 'rotate-180' : 'rotate-0'
              }`}
            >
              ▼
            </span>
          </button>
        </div>
      </div>

      <div
        ref={contentRef}
        className="bg-white mx-auto overflow-hidden shadow rounded-lg border w-2/5"
      >
        {isOpen && (
          <>
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                User Profile
              </h3>
              <p className="mt-1 max-w-2xl text-sm text-gray-500">
                My personnals informations
              </p>
            </div>
            <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
              <div className="py-3 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-800">Avatar</dt>
                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                  {user.image ? (
                    <Image
                      src={`/api/avatar/${String(user.id)}`}
                      alt="avatar"
                      width={40}
                      height={40}
                      className="rounded-full object-cover"
                    />
                  ) : (
                    <Link
                      className="text-blue-500"
                      href={`/userboard/image/${String(user.id)}`}
                    >
                      Ajouter un avatar
                    </Link>
                  )}
                </dd>
              </div>

              <div className="py-3 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-800">User name</dt>
                <dd className="mt-1 font-semibold text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                  {user.name}
                </dd>
              </div>

              <div className="py-3 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-800">Email</dt>
                <dd className="mt-1 font-semibold text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                  {user.email}
                </dd>
              </div>

              <div className="py-3 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-800">Vérifié</dt>
                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                  {user.verified ? '☑️ Vérifié' : '❌'}
                </dd>
              </div>

              <div className="py-3 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                <dt className="text-sm font-medium text-gray-800">Statut</dt>
                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                  {user.isActive ? '✅ Active' : '❌ Inactive'}
                </dd>
              </div>

              {user.role === 'ADMIN' && (
                <div className="py-3 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                  <dt className="text-sm font-medium text-gray-800">Admin</dt>
                  <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                    <Link
                      href={`/admin/board/${user.id}`}
                      className="text-green-800 hover:text-green-900"
                    >
                      Admin
                    </Link>
                  </dd>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
