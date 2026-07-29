import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { fetchCustomerById } from '@/src/app/datas/data';
import UserTable from './table';
import BackButton from '../../components/BackButton';
export default async function Page(props: {
  params: { id: string };
  searchParams?: { page?: string };
}) {
  const { id } = props.params;
  console.log('id reçu == ', id);

  const session = await auth(); // ✅ récup session serveur
  //const userRole = session?.user?.role;
  console.log('🥺 Session utilisateur :', session?.user?.id);
  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  if (!session?.user) {
    redirect('/home');
  }
  const userData = await fetchCustomerById(Number(id));
  //console.log('userData ' , userData)

  return (
    <div className="w-full">
      <div className="text-gray-400 text-md lg:ml-16">
        <BackButton /> / User Info
      </div>
      <div className="mb-8 mt-4 text-2xl font-bold text-gray-800 tracking-tight lg:ml-16">
        User Info
      </div>
      <div>
        <UserTable user={userData} id={Number(id)} idUser={session?.user?.id} />
      </div>
    </div>
  );
}
