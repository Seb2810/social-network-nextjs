import { auth } from '@/auth';
//import Link from "next/dist/client/link";

import InsertTitle from './table';
import CreateMenu from './Menu';
import MenuItem from './MenuItem';
import { getSiteTitle } from '@/src/app/datas/data';
import BackButton from '@/src/app/components/BackButton';

export default async function Page(props: { params: { id: string } }) {
  const { id } = await props.params;
  console.log('id reçu == ', id);

  const session = await auth(); // ✅ récup session serveur

  const userRole = session?.user?.role;
  console.log('Session utilisateur :', userRole);

  const sessionUserId = session?.user?.id;
  console.log('Session utilisateur :', sessionUserId);

  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  if (userRole !== 'ADMIN') {
    return <div>ACCESS DENIED</div>;
  }

  const titleSite = await getSiteTitle();

  return (
    <div className="w-full">
      <div className="text-gray-400 text-md lg:ml-16">
        <BackButton /> /Admin Parameters
      </div>
      <div className="font-bold text-2xl mt-2 mb-2 tracking-tight  lg:ml-16 text-xl md:text-2xl">
        ⚙️ ADMIN PARAMETERS
      </div>
      <div className="text-xl mt-8 font-bold text-gray-800 lg:ml-16 tracking-tight">
        📋 Titre du site :
        <span className="ml-2 text-blue-600">{titleSite}</span>
      </div>
      <InsertTitle session={session} />

      <div className="font-bold text-2xl mt-12 text-gray-800  lg:ml-16  mb-2 w-2/4 flex flex-col gap-6">
        ☰ MENU
        <MenuItem session={session} />
        <CreateMenu session={session} />
      </div>
      <div className="mt-6 flow-root"></div>
    </div>
  );
}
