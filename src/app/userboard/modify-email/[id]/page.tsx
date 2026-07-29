import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import RenewEmail from './form';

export default async function Page({ params }: { params: { id: string } }) {
  const { id } = await params;
  console.log('id ', id);
  const session = await auth();
  const userId = session?.user?.id;
  console.log('userId ', userId);

  if (userId !== id) {
    redirect('/');
  }

  return (
    <div>
      <RenewEmail id={id} />
    </div>
  );
}
