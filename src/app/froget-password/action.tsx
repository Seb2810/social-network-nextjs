'use server';

import { fetchUserByMail, fetchUserQuestion } from '@/src/app/datas/data';
import { renewEmailSchema } from '@/src/app/datas/definitions';

type FormState = {
  success?: boolean;
  message?: string[] | { question?: string; id?: number };
  errors?: {
    email?: string[];
    //question?: string[];
  };
  values?: {
    email?: string;
    //question?: string;
  };
};
export async function loginAction(
  prevState: FormState,
  formData: FormData,
  //success?:boolean
): Promise<FormState> {
  const data = {
    email: String(formData.get('email') || ''),
    // question: String(formData.get("question") || ""),
  };

  const parsed = renewEmailSchema.safeParse(data);

  if (!parsed.success) {
    const formFieldErrors = parsed.error.flatten().fieldErrors as {
      email?: string[];
      // question?: string[];
    };
    return {
      errors: {
        email: formFieldErrors?.email,
        //  question: formFieldErrors?.question,
      },
      values: {
        email: data.email as string,
        //  question: data.question as string,
      },
    };
  }

  const user = await fetchUserByMail(String(data.email));

  //const answer = await selectQuestionById(Number(userId))

  // console.log('👽 Answer to Question ' ,answer?.answer)

  if (user?.email !== data.email) {
    return {
      success: false,
      errors: {
        email: ['email does not match user account'],
      },
    };
  }

  if (user && user?.email === data?.email) {
    console.log('mail verified ok');
    const userQuestions = await fetchUserQuestion(user?.id); // This is an array
    console.log('userQuestions', userQuestions);

    // Get the first question from the array
    const firstQuestion = userQuestions?.question?.[0]?.question;
    console.log('question', firstQuestion);

    return {
      success: true,
      message: { question: firstQuestion, id: user?.id },
    };
  }

  return {
    success: false,
    errors: {
      email: ['Email does not match user account'],
    },
  };
}
