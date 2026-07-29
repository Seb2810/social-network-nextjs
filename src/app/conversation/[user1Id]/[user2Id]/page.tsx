import { auth } from '@/auth';
import { Metadata } from 'next/dist/lib/metadata/types/metadata-interface';
import Conversation from './data';

//import { User } from '@/src/app/api/definitions';

export const metadata: Metadata = {
  title: 'Messages',
};

export default async function Page({
  params,
}: {
  params: { user1Id: string; user2Id: string };
}) {
  //user1Id = session user.id
  //user2Id authors id
  console.log('params ', await params);
  const id1 = (await params).user1Id;
  const id2 = (await params).user2Id;

  console.log('customer id ', id1);
  console.log('author id ', id2);

  const session = await auth();
  console.log('session id ', session?.user?.id);
  const myUserId = Number(session?.user?.id);
  console.log('myUserId ', myUserId);

  if (session) {
    return (
      <div>
        <Conversation
          user1Id={parseInt(id1)}
          user2Id={parseInt(id2)}
          currentUser={myUserId}
        />
        <div className="flex flex-row min-h-screen justify-center items-center mt-4 mb-4"></div>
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
