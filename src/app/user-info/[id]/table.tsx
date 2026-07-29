import { $Enums } from '@prisma/client';
import Link from 'next/link';
import Image from 'next/image';

type userData = {
  id: number;
  name: string;
  email: string;
  password: string;
  image: Uint8Array<ArrayBufferLike>;
  role: $Enums.Role;
  deletedAt: Date | null;
  isActive: boolean;
  verified: boolean;
};

export default async function UserTable({
  user,
  id,
  idUser,
}: {
  user: userData;
  id: number;
  idUser: string | undefined;
}) {
  console.log('user ', user);
  console.log('id ', id);
  console.log('idUser ', idUser);

  return (
    <div className="bg-white mx-auto overflow-hidden shadow rounded-lg border w-2/5 mt-10">
      <div className="px-4 py-5 sm:px-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900">
          User Profile
        </h3>
        <p className="mt-1 max-w-2xl text-sm text-gray-500">
          This is some information about the user.
        </p>
      </div>
      <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
        <dl className="sm:divide-y sm:divide-gray-200">
          <div className="py-3 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-800">Avatar</dt>
            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {user?.image ? (
                <Image
                  src={`/api/avatar/${user.id}`}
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
            </dd>
          </div>

          <div className="py-3 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-800">User name</dt>
            <dd className="mt-1 font-semibold text-sm text-gray-900 sm:mt-0 sm:col-span-2">
              {user.name}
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

          <div className="py-3 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
            <dt className="text-sm font-medium text-gray-800">Contact</dt>
            <dd className="mt-1 text-4xl text-gray-900 sm:mt-0 sm:col-span-2">
              <Link href={`/conversation/${idUser}/${String(user.id)}/`}>
                {' '}
                💬
              </Link>
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
