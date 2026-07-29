import { Metadata } from 'next';
import {
  fetchCategories,
  fetchPostLimitsbyauthorId,
  fetchPostCountbyauthorId,
} from '@/src/app/datas/data';
//import{verifySession} from '@/src/app/session/dal'
//import{GetArticle} from '@/src/app/datas/data'

import Pagination from './pagination';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import PostTable from './table';

export const metadata: Metadata = {
  title: 'articles',
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string; page: string }>;
}) {
  //const id = (await props.searchParams)?.id;
  const { id, page } = await params;

  console.log('id from params :', id);
  console.log('page from params :', page);

  const session = await auth(); // ✅ récup session serveur
  const userId = session?.user?.id;
  console.log('Session utilisateur :', userId);
  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  if (parseInt(userId) !== parseInt(id)) {
    redirect('/login');
  }

  //const searchParams = await props.searchParams;

  //const currentPage = Number(searchParams?.page) || 1;
  const currentPage = Number(page) || 1;

  const itemsPerPage = 5;

  const startIndex = (currentPage - 1) * itemsPerPage;

  const totalPage1 = await fetchPostCountbyauthorId(parseInt(id));

  const totalPage = Math.ceil(Number(totalPage1) / itemsPerPage);

  console.log('totalPage ', totalPage);

  const articles = await fetchPostLimitsbyauthorId(
    itemsPerPage,
    startIndex,
    parseInt(id),
  );

  console.log('customers ', articles);

  const categories = await fetchCategories();

  console.log('categories ', categories);

  //const articles = await GetArticle();
  // const session = await verifySession()

  //console.log('session ' , session)

  //if(session)

  return (
    <div>
      <PostTable
        articles={articles}
        limit={itemsPerPage}
        offset={startIndex}
        id={parseInt(id)}
      />

      <Pagination
        totalPages={totalPage}
        currentPage={currentPage}
        id={parseInt(id)}
      />
    </div>
  );
}
