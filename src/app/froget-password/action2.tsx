'use server';

//import { auth  } from "@/auth";
import {
  fetchUser,
  selectQuestionById,
  updatePassword,
} from '@/src/app/datas/data';
import { securityQuestionSchema } from '@/src/app/datas/definitions';

function generatePassword(): string {
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const specialChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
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
    id?: string[];
    question?: string[];
  };
  values?: {
    id?: string;
    question?: string;
  };
};
export async function QuestionAction(
  prevState: FormState,
  formData: FormData,
  //success?:boolean
): Promise<FormState> {
  const data = {
    // email: String(formData.get("email") || ""),
    question: String(formData.get('question') || ''),
    id: String(formData.get('id') || ''),
  };

  //  const session = await auth();
  //id session
  // const userId = session?.user?.id;

  const parsed = securityQuestionSchema.safeParse(data);

  if (!parsed.success) {
    const formFieldErrors = parsed.error.flatten().fieldErrors as {
      //id?: string[];
      question?: string[];
    };
    return {
      errors: {
        question: formFieldErrors?.question,
        // id: formFieldErrors?.id,
      },
      values: {
        //  id: data.id as string,
        question: data.question as string,
      },
    };
  }

  const user = await fetchUser(Number(data?.id));

  const answer = await selectQuestionById(Number(data?.id));

  console.log('👽 Answer to Question ', answer?.answer);

  if (data?.question !== answer?.answer) {
    return {
      success: false,
      errors: {
        question: ['question does not match user account'],
      },
    };
  }

  const newPassword = generatePassword();

  console.log('new password', newPassword);

  const updatePass = await updatePassword(
    Number(data?.id),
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
      address: user?.email,
      subject: 'Le Mot de passe bien a été mis à jour',
      message: `Bonjour ${user?.name} <br/> Votre mot de passe  a bien été mis a jour  <br/> Desormais utilsez votre nouveau mot de passe : ${newPassword} pour vous Connecter <br/> <br/> `,
    }),
  });

  return {
    success: true,
    message: `Votre nouveau mot de passe : <br/> <b> ${newPassword} </b> `,
  };

  /*
  return {
    success: false,
    errors: {
          question: ["question does not match user account"],
    },
  };
  */
}
