import { Metadata } from 'next';
import { fetchPostCount, fetchPostLimits } from '@/src/app/datas/data';
//import{verifySession} from '@/src/app/session/dal'
//import{GetArticle} from '@/src/app/datas/data'
import PostTable from './table';
import Pagination from './pagination';
import DropdownMenu from '../components/DopdownButton';
import { auth } from '@/auth';

export const metadata: Metadata = {
  title: 'articles',
};

export default async function Page(props: {
  searchParams?: Promise<{
    page?: string;
    sort?: string;
    order?: 'asc' | 'desc';
  }>;
}) {
  const session = await auth();

  const userId = session?.user?.id;

  console.log('userId ', userId);

  const searchParams = await props.searchParams;

  const currentPage = Number(searchParams?.page) || 1;

  const sort = searchParams?.sort || 'id';

  const order = searchParams?.order || 'asc';

  const itemsPerPage = 8;

  const startIndex = (currentPage - 1) * itemsPerPage;

  const totalPage1 = await fetchPostCount();

  const totalPage = Math.ceil(Number(totalPage1) / itemsPerPage);

  console.log('totalPage ', totalPage);

  const articles = await fetchPostLimits(itemsPerPage, startIndex, sort, order);

  if (session) {
    return (
      <div>
        <h1 className="mb-8 font-roboto tracking-tight font-semibold text-2xl lg:text-6xl  lg:ml-20 ml-8 mt-5">
          📝Articles
        </h1>

        <DropdownMenu />

        <PostTable
          articles={articles}
          limit={itemsPerPage}
          offset={startIndex}
        />

        <Pagination
          totalPages={totalPage}
          currentPage={currentPage}
          sort={sort}
          order={order}
        />
      </div>
    );
  } else {
    return (
      <div className="flex flex-row min-h-screen justify-center items-center mt-4 mb-4">
        <h2>You are not Logged in</h2>
      </div>
    );
  }
}
