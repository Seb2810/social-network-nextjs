'use server';

import { auth } from '@/auth';
import { fetchCustomerById, updateQuestionById } from '@/src/app/datas/data';
import { questionEmailSchema } from '@/src/app/datas/definitions';

type FormState = {
  success?: boolean;
  message?: string;
  errors?: {
    question?: string[];
    answer?: string[];
  };
  values?: {
    question?: string;
    answer?: string;
  };
};
export async function updateAction(
  prevState: FormState,
  formData: FormData,
  //success?:boolean
): Promise<FormState> {
  const data = {
    question: String(formData.get('question') || ''),
    answer: String(formData.get('answer') || ''),
  };

  const session = await auth();
  //id session
  const userId = session?.user?.id;

  const parsed = questionEmailSchema.safeParse(data);

  if (!parsed.success) {
    const formFieldErrors = parsed.error.flatten().fieldErrors;
    return {
      errors: {
        question: formFieldErrors?.question,
        answer: formFieldErrors?.answer,
      },
      values: {
        question: data.question as string,
        answer: data.answer as string,
      },
    };
  }

  const user = await fetchCustomerById(Number(userId));

  if (user) {
    const updatePass = await updateQuestionById(
      Number(userId),
      data.question,
      data.answer,
    );

    console.log('updatePassword ', updatePass);

    return {
      success: true,
      message: 'ok',
    };
  }

  return {
    success: false,
    errors: {
      question: ['La question ne corresponds pas '],
      answer: ['La réponse ne corresponds pas'],
    },
  };
}
