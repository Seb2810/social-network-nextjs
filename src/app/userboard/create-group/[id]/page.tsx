import { Metadata } from 'next';
//import { User } from '@/src/app/api/definitions';
import { auth } from '@/auth';
import { redirect } from 'next/dist/client/components/navigation';
//import Link from 'next/link';
//import { fetchCustomerById } from '@/src/app/datas/data';
import { AddGroupForm } from './FormSystem';
import BackButton from '@/src/app/components/BackButton';
//import ArrowDownRightIcon from '@heroicons/react/20/solid/ArrowDownRightIcon';
//import DeleteButton from '../../components/deletebutton';
//import DeleteButtonClient from '../../../components/userAccountDelete';

export const metadata: Metadata = {
  title: 'Edit Customer',
};

export default async function Page({ params }: { params: { id: string } }) {
  const { id } = await params; // 👈 important
  // const parsedId = parseInt(id);

  const session = await auth(); // ✅ récup session serveur
  const userId = session?.user?.id;
  console.log('Session utilisateur :', userId);
  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  if (String(userId) !== String(id)) {
    redirect('/home');
  }

  // const customer  = await fetchCustomerById(parsedId);

  return (
    <div className="w-full">
      <div className="text-gray-400 text-md lg:ml-16">
        <BackButton /> Groupes/ Créer un groupe
      </div>
      <div className="mb-8 mt-4 text-2xl font-bold text-gray-800 tracking-tight lg:ml-16">
        ➡️ Groupe création
      </div>
      <div className="container mx-auto px-4 py-8">
        <AddGroupForm session={session} />
      </div>
    </div>
  );
}
