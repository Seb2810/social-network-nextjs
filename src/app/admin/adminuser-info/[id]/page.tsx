import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { fetchCustomerById } from '@/src/app/datas/data';
import InfoTable from './table';
import BackButton from '@/src/app/components/BackButton';
export default async function Page(props: {
  params: { id: string };
  searchParams?: { page?: string };
}) {
  const { id } = props.params;
  console.log('id reçu == ', id);

  const session = await auth(); // ✅ récup session serveur
  const userRole = session?.user?.role;
  console.log('Session utilisateur :', userRole);
  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  if (userRole !== 'ADMIN') {
    redirect('/actform');
  }
  const userData = await fetchCustomerById(parseInt(id));
  //console.log('userData ' , userData)

  return (
    <div className="w-full">
      <div className="text-gray-400 text-md lg:ml-16">
        <BackButton /> /Admin USER INFORMATION
      </div>
      <div className="font-bold text-2xl mb-2 mt-4 tracking-tight  lg:ml-16 text-xl md:text-2xl">
        ⚙️ ADMIN USER INFORMATION
      </div>

      <InfoTable user={userData} id={parseInt(id)} />
    </div>
  );
}
