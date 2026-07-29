import { fetchPostLikeByGroup } from '@/src/app/datas/data';
import { Metadata } from 'next';

//import { User } from '@/src/app/api/definitions';
import { auth } from '@/auth';
//import { redirect } from 'next/dist/client/components/navigation';

import BackButton from '@/src/app/components/BackButton';
import GroupTableBygroupId from './table';
//import { prisma } from '@/lib/prisma';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Edit Customer',
};

export default async function Page({ params }: { params: { id: string } }) {
  //  const { id } = await params; // 👈 important
  const { id } = await params; // 👈 important

  const groupIdNumber = Number(id); // Convertir en nombre

  console.log('ID du groupe :', groupIdNumber);

  const session = await auth(); // ✅ récup session serveur
  const userId = session?.user?.id;

  console.log('Session utilisateur :', userId);

  const userRole = session?.user?.role;

  console.log('Session utilisateur role :', userRole);

  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  if (userRole !== 'ADMIN') {
    redirect('/actform');
  }

  const groups = await fetchPostLikeByGroup(groupIdNumber);

  return (
    <div className="w-full">
      <div className="text-gray-400 text-md lg:ml-16">
        <BackButton /> /Groupes
      </div>
      <div className="mb-8 mt-4 text-2xl font-bold text-gray-800 tracking-tight lg:ml-16">
        ➡️ Groupes
      </div>
      <GroupTableBygroupId groups={groups} />
    </div>
  );
}
