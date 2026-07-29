import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import RenewPassword from './form';
import { selectQuestionById } from '@/src/app/datas/data';

export default async function Page({ params }: { params: { id: string } }) {
  const { id } = await params;
  console.log('id ', id);
  const session = await auth();
  const userId = session?.user?.id;
  console.log('userId ', userId);

  if (userId !== id) {
    redirect('/');
  }

  const question = await selectQuestionById(Number(userId));

  return (
    <div>
      <RenewPassword id={id} question={question} />
    </div>
  );
}
