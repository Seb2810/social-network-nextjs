'use server';

import { auth } from '@/auth';
import {
  fetchCustomerById,
  selectQuestionById,
  updatePassword,
} from '@/src/app/datas/data';
import { renewPswdSchema } from '@/src/app/datas/definitions';

function generatePassword(): string {
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const specialChars = '!@#$%^&*()_+-=[]{}|;:,.?';
  const allChars = uppercase + lowercase + numbers + specialChars;

  // Ensure at least one of each required type
  let password = '';
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += specialChars[Math.floor(Math.random() * specialChars.length)];

  // Fill remaining 7 characters with random characters from all sets
  for (let i = password.length; i < 10; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }

  // Shuffle to randomize character positions
  return password
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');
}

type FormState = {
  success?: boolean;
  message?: string;
  errors?: {
    email?: string[];
    question?: string[];
  };
  values?: {
    email?: string;
    question?: string;
  };
};
export async function loginAction(
  prevState: FormState,
  formData: FormData,
  //success?:boolean
): Promise<FormState> {
  const data = {
    email: String(formData.get('email') || ''),
    question: String(formData.get('question') || ''),
  };

  const session = await auth();
  //id session
  const userId = session?.user?.id;

  const parsed = renewPswdSchema.safeParse(data);

  if (!parsed.success) {
    const formFieldErrors = parsed.error.flatten().fieldErrors as {
      email?: string[];
      question?: string[];
    };
    return {
      errors: {
        email: formFieldErrors?.email,
        question: formFieldErrors?.question,
      },
      values: {
        email: data.email as string,
        question: data.question as string,
      },
    };
  }

  const user = await fetchCustomerById(Number(userId));

  const answer = await selectQuestionById(Number(userId));

  console.log('👽 Answer to Question ', answer?.answer);

  if (data?.question !== answer?.answer) {
    return {
      success: false,
      errors: {
        question: ['question does not match user account'],
      },
    };
  }

  if (user && user?.email === data.email) {
    const newPassword = generatePassword();

    console.log('new password', newPassword);

    const updatePass = await updatePassword(
      Number(userId),
      String(newPassword),
    );

    console.log('updatePassword ', updatePass);

    //send mail wit pswd
    await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/contact-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: user?.name,
        email: user?.email,
        address: data?.email,
        subject: 'Le Mot de passe bien a été mis à jour',
        message: `Bonjour ${user?.name} <br/> Votre mot de passe  a bien été mis a jour  <br/> Desormais utilsez votre nouveau mot de passe : ${newPassword} pour vous Connecter <br/> <br/> `,
      }),
    });

    return {
      success: true,
      message: newPassword,
    };
  }

  return {
    success: false,
    errors: {
      email: ['Email does not match user account'],
      question: ['question does not match user account'],
    },
  };
}
