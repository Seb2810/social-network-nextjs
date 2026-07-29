import { fetchPostLikeByGroup } from '@/src/app/datas/data';
import { Metadata } from 'next';

//import { User } from '@/src/app/api/definitions';
import { auth } from '@/auth';
//import { redirect } from 'next/dist/client/components/navigation';

import BackButton from '@/src/app/components/BackButton';
import GroupTableBygroupId from './table';
import { prisma } from '@/lib/prisma';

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

  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  /* if (String(userId) !== String(id)) {
       redirect("/actform");
         }
       */

  // Extract group info from the first post, or fetch the group separately

  const isMember = await prisma.groupMember.findFirst({
    where: {
      userId: parseInt(String(userId)),
      groupId: parseInt(String(id)),
    },
  });

  if (!isMember) {
    console.log('Utilisateur non membre du groupe, accès refusé');
    return (
      <div className="w-full">
        <div className="text-gray-400 text-md lg:ml-16">
          <BackButton /> /Groupes
        </div>
        <div className="mb-8 mt-4 text-2xl font-bold text-gray-800 tracking-tight lg:ml-16">
          ➡️ Groupes
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-lg">
          Vous ne faites pas partie de ce groupe. Veuillez rejoindre le groupe
          pour accéder à son contenu.
        </div>
      </div>
    );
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
