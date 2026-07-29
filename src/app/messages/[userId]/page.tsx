import { auth } from '@/auth';
import { Metadata } from 'next/dist/lib/metadata/types/metadata-interface';
import Message from './table';

export const metadata: Metadata = {
  title: 'Messages',
};

export default async function Page({ params }: { params: { userId: number } }) {
  console.log('params ', await params);

  const id1 = (await params).userId;
  console.log('customer id ', id1);

  const session = await auth();

  console.log('session user id ', session?.user?.id);
  const myUserId = Number(session?.user?.id);

  console.log('myUserId ', myUserId);

  if (session && Number(id1) === myUserId) {
    /* const contacts  = await getUserConversations(id1);
     console.log('contacts ' , contacts)

    */

    return (
      <div className="flex flex-row min-h-screen justify-center items-center mt-4 mb-4">
        <Message userId={myUserId} />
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
