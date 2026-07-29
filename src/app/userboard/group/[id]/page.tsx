import { fetchCustomerById } from '@/src/app/datas/data';
import { Metadata } from 'next';

//import { User } from '@/src/app/api/definitions';
import { auth } from '@/auth';
import { redirect } from 'next/dist/client/components/navigation';
import Link from 'next/link';
import BackbuttonHelper from '@/src/app/components/BackbuttonHelper';

//import ArrowDownRightIcon from '@heroicons/react/20/solid/ArrowDownRightIcon';
//import DeleteButton from '../../components/deletebutton';
//import DeleteButtonClient from '../../../components/userAccountDelete';

export const metadata: Metadata = {
  title: 'Edit Customer',
};

export default async function Page({ params }: { params: { id: string } }) {
  const { id } = await params; // 👈 important
  const parsedId = parseInt(id);

  const session = await auth(); // ✅ récup session serveur
  const userId = session?.user?.id;
  console.log('Session utilisateur :', userId);
  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  if (String(userId) !== String(id)) {
    redirect('/actform');
  }

  const customer = await fetchCustomerById(parsedId);

  //console.log(' customer id ' , customer);

  return (
    <div className="w-full">
      <div className="text-gray-400 text-md lg:ml-16">
        <BackbuttonHelper
          link={`/userboard/dashboard/${String(customer.id)}`}
        />{' '}
        /Groupes
      </div>
      <div className="mb-8 mt-4 text-2xl font-bold text-gray-800 tracking-tight lg:ml-16">
        ➡️ Groupes
      </div>
      <div className="mx-auto px-4 py-8">
        <div className="mb-8 mt-4 text-xl font-bold text-gray-800 tracking-tight lg:ml-16">
          <Link href={`/userboard/my-groups/${String(customer.id)}`}>
            {' '}
            👥💬 Mes Groupes
          </Link>
        </div>
        <div className="mb-8 mt-4 text-xl font-bold text-gray-800 tracking-tight lg:ml-16">
          <Link href={`/userboard/create-group/${String(customer.id)}`}>
            {' '}
            👥 Créer un groupe
          </Link>
        </div>

        <div className="mb-8 mt-4 text-xl font-bold text-gray-800 tracking-tight lg:ml-16">
          <Link href={`/userboard/all-groups/${String(customer.id)}`}>
            {' '}
            👥👥 Tous les groupes
          </Link>
        </div>
      </div>
    </div>
  );
}
