import { Metadata } from 'next';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import {
  fetchCategories,
  fetchPostLimitsbyauthorId,
  fetchPostCountbyauthorId,
  fetchPostLimitsby,
  fetchPostCountby,
} from '@/src/app/datas/data';
//import{verifySession} from '@/src/app/session/dal'
//import{GetArticle} from '@/src/app/datas/data'
import PostTable from './table';
import Pagination from './pagination';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import BackButton from '../../components/BackButton';

export const metadata: Metadata = {
  title: 'articles',
};

export default async function Page(props: {
  searchParams?: Promise<{
    id?: string;
    page?: string;
  }>;
}) {
  const id = (await props.searchParams)?.id;

  console.log('id from props :', id);

  const session = await auth(); // ✅ récup session serveur
  const userRole = session?.user?.role;
  console.log('Session utilisateur :', userRole);
  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  if (userRole !== 'ADMIN') {
    redirect('/actform');
  }

  const searchParams = await props.searchParams;

  const currentPage = Number(searchParams?.page) || 1;

  const itemsPerPage = 5;

  const startIndex = (currentPage - 1) * itemsPerPage;

  //  const totalPage1  = await fetchPostCountbyauthorId(parseInt(id));

  const totalPage1 = await fetchPostCountby();

  const totalPage = Math.ceil(Number(totalPage1) / itemsPerPage);

  console.log('totalPage ', totalPage);

  //const articles = await fetchPostLimitsbyauthorId(itemsPerPage , startIndex, parseInt(id));
  const articles = await fetchPostLimitsby(itemsPerPage, startIndex);

  //console.log('customers ' , articles)

  const categories = await fetchCategories();

  console.log('categories ', categories);

  return (
    <div>
      <div className="text-gray-400 text-md lg:ml-16">
        <BackButton /> /Articles
      </div>

      <PostTable
        articles={articles}
        limit={itemsPerPage}
        offset={startIndex}
        id={id}
      />

      <Pagination totalPages={totalPage} />
    </div>
  );
}
