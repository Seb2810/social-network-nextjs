import BackbuttonHelper from '@/src/app/components/BackbuttonHelper';
import SaveProfil from './form';
import { redirect } from 'next/navigation';
import { auth } from '@/auth';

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

  return (
    <div className="w-full">
      <div className="text-blue-400 text-md lg:ml-16">
        <BackbuttonHelper link={`/userboard/parameters/${id}`} />{' '}
        <span className="text-gray-400"> / Completer mon profil</span>
      </div>
      <div className="mb-8 mt-4 text-2xl font-bold text-gray-800 tracking-tight lg:ml-16">
        ☑️ Completer mon profil
      </div>
      <SaveProfil id={id} />
    </div>
  );
}
