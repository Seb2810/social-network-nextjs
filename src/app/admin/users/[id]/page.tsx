import {
  fetchCustomersCount,
  fetchCustomerslimits,
} from '@/src/app/datas/data';
import CustomersTable from './table';
import Pagination from './pagination';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import BackButton from '@/src/app/components/BackButton';

export default async function Page(props: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{
    page?: string;
  }>;
}) {
  const session = await auth(); // ✅ récup session serveur
  const userRole = session?.user?.role;
  console.log('Session utilisateur :', userRole);
  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  if (userRole !== 'ADMIN') {
    redirect('/actform');
  }

  const { id } = await props.params;

  console.log('id reçu == ', id);

  const searchParams = await props.searchParams;

  const currentPage = Number(searchParams?.page) || 1;

  const itemsPerPage = 12;

  const startIndex = (currentPage - 1) * itemsPerPage;

  const totalPage1 = await fetchCustomersCount();

  const totalPage = Math.ceil(Number(totalPage1) / itemsPerPage);

  //console.log('totalPage ' , totalPage)

  const customers = await fetchCustomerslimits(itemsPerPage, startIndex);

  //console.log('customers ' , customers)

  return (
    <div className="w-full">
      <div className="text-gray-400 text-md lg:ml-16">
        <BackButton /> /Admin User Management
      </div>
      <div className="font-bold text-2xl mt-4 mb-2 tracking-tight  lg:ml-16 text-xl md:text-2xl">
        ⚙️ ADMIN USER MANAGEMENT
      </div>
      <div className="mt-6 flow-root mx-auto  mb-10">
        <CustomersTable
          customers={customers}
          limit={itemsPerPage}
          offset={startIndex}
        />

        <Pagination totalPages={totalPage} />
      </div>
    </div>
  );
}
