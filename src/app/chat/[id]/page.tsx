import { Metadata } from 'next';

import { auth } from '@/auth';
import Chat from './chat';
import { redirect } from 'next/navigation';
//import { useRouter } from "next/navigation";
//import { Category , Options , UserOptions } from '@/src/app/datas/definitions';

export const metadata: Metadata = {
  title: 'articles',
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const session = await auth();
  const id = (await params).id;
  //const router = useRouter();

  if (!id) {
    redirect('/');
  }

  console.log('session ', session);

  if (session) {
    return (
      <div className="flex flex-row min-h-screen justify-center items-center mt-4 mb-4">
        <Chat conversationId={parseInt(id)} />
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
