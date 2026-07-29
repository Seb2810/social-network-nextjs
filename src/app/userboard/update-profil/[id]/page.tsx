import BackButton from '@/src/app/components/BackButton';
import UpdateProfil from './form';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import { fetchUserProfil } from '@/src/app/datas/data';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  console.log('id :', id);

  const session = await auth(); // ✅ récup session serve
  const userId = session?.user?.id;

  console.log('Session utilisateur :', userId);

  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  if (String(userId) !== String(id)) {
    redirect('/actform');
  }

  const userInfo = await fetchUserProfil(Number(userId));

  return (
    <div>
      <div className="text-gray-400 text-md lg:ml-16">
        <BackButton /> / Mettre à jour mon profil
      </div>
      <div className="mb-8 mt-4 text-2xl font-bold text-gray-800 tracking-tight lg:ml-16">
        Mettre à jour mon profil
      </div>
      <UpdateProfil id={id} userInfo={userInfo} />
    </div>
  );
}
