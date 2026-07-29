import { Metadata } from 'next';
//import{verifySession} from '@/src/app/session/dal'
import { FetchCategoies, fetchUniqueGroup } from '@/src/app/datas/data';
import { AddArticleForm } from './Formpost';
import { auth } from '@/auth';
import BackButton from '../../components/BackButton';
//import { Category , Options , UserOptions } from '@/src/app/datas/definitions';

export const metadata: Metadata = {
  title: 'articles',
};

export default async function Page(props: {
  searchParams: Promise<{
    groupId: string;
  }>;
}) {
  const searchParam = await props.searchParams;

  const groupId = searchParam.groupId;

  console.log('groupId ', groupId);

  const categories = await FetchCategoies();

  const session = await auth();
  console.log('session Delcookie ', session);
  // const session = await verifySession()

  console.log('session ', session);

  const idOfGroup = parseInt(groupId);

  const group = await fetchUniqueGroup(idOfGroup);
  console.log('groups ', group);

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
          <AddArticleForm
            session={session}
            categories={categories}
            groupId={groupId}
            groups={group}
          />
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
