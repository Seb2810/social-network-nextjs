import { redirect } from 'next/navigation';
import { auth } from '@/auth';
import QuestionPswd from './form';
import { selectQuestionById } from '@/src/app/datas/data';
import Existing from './question';
import BackButton from '@/src/app/components/BackButton';

export default async function Page({ params }: { params: { id: string } }) {
  const { id } = await params;
  console.log('id ', id);
  const session = await auth();
  const userId = session?.user?.id;
  console.log('userId ', userId);

  if (userId !== id) {
    redirect('/');
  }

  //check if question is existions

  const question = await selectQuestionById(Number(userId));
  console.log('🐭 question ', question);

  return (
    <div>
      <div className="text-gray-400 text-md lg:ml-16">
        <BackButton /> / Sécuriser le mot de passe
      </div>
      <div className="mb-8 mt-4 text-2xl font-bold text-gray-800 tracking-tight lg:ml-16">
        🔑 Sécuriser le mot de passe
      </div>

      <div>
        {question !== null ? (
          <Existing id={id} question={question} />
        ) : (
          <QuestionPswd id={id} />
        )}
      </div>
    </div>
  );
}
