'use server';

//import { auth  } from "@/auth";
import { verifiedProfil } from '@/src/app/datas/data';
//import {securityQuestionSchema} from "@/src/app/datas/definitions";
import { auth } from '@/auth';
import { verifyVerificationCode } from '@/src/app/components/helper';

type QuestionFormState = {
  success: boolean;
  message?: string | string[] | { question?: string };
  errors?: {
    question?: string[];
  };
};
export async function QuestionAction(
  prevState: QuestionFormState,
  formData: FormData,
): Promise<QuestionFormState> {
  const data = {
    // email: String(formData.get("email") || ""),
    question: String(formData.get('question') || ''),
    id: String(formData.get('id') || ''),
  };

  console.log('-----------reponse question ', data?.question);

  const session = await auth();

  const userId = Number(session?.user?.id);

  console.log('👀 userId ', userId);

  if (!data.question) {
    return {
      success: false,
      errors: { question: ['Code requis'] },
      message: 'Veuillez saisir le code.',
    };
  }

  const result = await verifyVerificationCode(userId, data.question);
  if (!result.ok) {
    return {
      success: false,
      errors: {
        question: [
          result.reason === 'expired' ? 'Code expiré' : 'Code invalide',
        ],
      },
      message: 'Code incorrect',
    };
  }

  const userVerified = await verifiedProfil(Number(userId));

  console.log('userVerified ', userVerified);

  //send mail wit pswd
  await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/contact-email`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: session?.user?.name,
      email: session?.user?.email,
      //address: session?.user?.email,
      address: 'seb.collinet01@gmail.com',
      subject: 'Vérification du profil',
      message: `Bonjour ${session?.user?.name} <br/> Votre profil a bien été vérifié  <br/>  <br/> <br/> `,
    }),
  });

  return {
    success: true,
    message: `Votre profil a été Vérifié <br/> <b>${session?.user?.name} </b> `,
  };
}
