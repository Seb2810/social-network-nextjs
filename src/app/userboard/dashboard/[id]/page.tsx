import { fetchCustomerById } from '@/src/app/datas/data';
import { Metadata } from 'next';
import CustomersTable from './table';
//import { User } from '@/src/app/api/definitions';
import { auth } from '@/auth';
import { redirect } from 'next/dist/client/components/navigation';
import Link from 'next/link';
//import ArrowDownRightIcon from '@heroicons/react/20/solid/ArrowDownRightIcon';
//import DeleteButton from '../../components/deletebutton';
//import DeleteButtonClient from '../../../components/userAccountDelete';

export const metadata: Metadata = {
  title: 'Edit Customer',
};

export default async function Page({ params }: { params: { id: string } }) {
  const { id } = await params; // 👈 important
  // const parsedId = parseInt(id);
  console.log('👉id from params', id);
  const session = await auth(); // ✅ récup session serveur
  const userId = session?.user?.id;
  console.log('Session utilisateur :', userId);
  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  if (String(userId) !== String(id)) {
    redirect('/actform');
  }

  const customer = await fetchCustomerById(Number(id));

  //console.log(' customer id ' , customer);

  return (
    <div>
      <CustomersTable user={customer} />
      <div className="my-5 flex flex-col p-5 lg:px-48 lg:py-11">
        <h4 className="ml-5 mt-4 box-border m-0  text-gray-600  font-semibold leading-tight tracking-tight  border-solid text-md">
          📝 MES POSTS
        </h4>
        <Link
          href={`/userboard/update/${userId}/${String(1)}`}
          className="flex items-center gap-2 text-gray-900"
        >
          <h3 className="hover:text-blue-500 ml-5 mt-4 box-border m-0 text-sm font-semibold leading-tight tracking-tight  border-solid sm:text-md md:text-md">
            cliquez ici pour voir les posts que vous avez publié
          </h3>
        </Link>

        <h4 className="ml-5 mt-4 box-border m-0  text-gray-600 text-md font-semibold leading-tight tracking-tight  border-solid sm:text-md md:text-md">
          🖊️ AJOUER UN POST
        </h4>
        <Link
          href={`/userboard/create-post/${id}`}
          className="flex items-center gap-2 text-gray-900"
        >
          <h3 className="hover:text-blue-500 ml-5 mt-4 box-border m-0 text-sm font-semibold leading-tight tracking-tight  border-solid sm:text-md md:text-md">
            cliquez ici pour ajouter un post
          </h3>
        </Link>

        <div>
          <h4 className="ml-5 mt-4 box-border m-0 text-gray-600  font-semibold leading-tight tracking-tight  border-solid text-sm">
            👥💬 Gropues
          </h4>
          <h3 className="cursor-pointer ml-5 mt-4 box-border m-0 text-sm text-blue-400 font-semibold leading-tight tracking-tight  border-solid">
            <Link href={`/userboard/group/${String(customer.id)}`}>
              Acceder aux Groupes ici
            </Link>
          </h3>
        </div>

        <div>
          <h4 className="ml-5 mt-4 box-border m-0 text-gray-600  font-semibold leading-tight tracking-tight  border-solid text-sm">
            ⚙️ PARAMETRES
          </h4>
          <h3 className="cursor-pointer ml-5 mt-4 box-border m-0 text-sm text-blue-400 font-semibold leading-tight tracking-tight  border-solid">
            <Link href={`/userboard/parameters/${String(customer.id)}`}>
              Acceder aux parametres ici
            </Link>
          </h3>
        </div>
      </div>
    </div>
  );
}
