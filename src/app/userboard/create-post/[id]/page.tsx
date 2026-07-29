import { Metadata } from 'next';
//import{verifySession} from '@/src/app/session/dal'
import { FetchCategoies } from '@/src/app/datas/data';
import { AddArticleForm } from './PostForm';
import { auth } from '@/auth';
import BackButton from '@/src/app/components/BackButton';
//import { Category , Options , UserOptions } from '@/src/app/datas/definitions';

export const metadata: Metadata = {
  title: 'articles',
};

export default async function PagePage({ params }: { params: { id: string } }) {
  const categories = await FetchCategoies();

  const { id } = await params;
  console.log('id ', id);
  const session = await auth();
  console.log('session ', session);

  const userId = session?.user?.id;

  console.log('userId ', userId);

  if (session) {
    return (
      <div>
        <div className="text-gray-400 text-md lg:ml-16">
          <BackButton /> / Ajouter Article
        </div>
        <div className="mb-8 mt-4 text-2xl font-bold text-gray-800 tracking-tight lg:ml-16">
          ✏️ Ajouter un article
        </div>
        <div className="flex flex-row min-h-screen justify-center items-center mt-4 mb-4">
          <AddArticleForm session={session} categories={categories} />
        </div>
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
