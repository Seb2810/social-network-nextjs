'use server';

import { auth } from '@/auth';
import { fetchCustomerById, updateMail } from '@/src/app/datas/data';
import { modifEmailSchema } from '@/src/app/datas/definitions';

type FormState = {
  success?: boolean;
  message?: string;
  errors?: {
    oldEmail?: string[];
    email?: string[];
  };
  values?: {
    oldEmail?: string;
    email?: string;
  };
};
export async function loginAction(
  prevState: FormState,
  formData: FormData,
  //success?:boolean
): Promise<FormState> {
  const data = {
    oldEmail: String(formData.get('oldEmail') || ''),
    email: String(formData.get('email') || ''),
  };

  const session = await auth();
  //id session
  const userId = session?.user?.id;

  const parsed = modifEmailSchema.safeParse(data);

  if (!parsed.success) {
    const formFieldErrors = parsed.error.flatten().fieldErrors;
    return {
      errors: {
        oldEmail: formFieldErrors?.oldEmail,
        email: formFieldErrors?.email,
      },
      values: {
        oldEmail: data.oldEmail as string,
        email: data.email as string,
      },
    };
  }

  const user = await fetchCustomerById(parseInt(userId));

  console.log('user mail from fetch ', user?.email);
  console.log('user mail ', data.oldEmail);

  if (user && user?.email === data.oldEmail) {
    const updatePass = await updateMail(Number(userId), String(data.email));

    console.log('updatePassword ', updatePass);

    //🤖send mail wit pswd

    await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/contact-email`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: user?.name,
        email: data?.email,
        address: data?.email,
        subject: 'Le mail a été mis à jour',
        message: `Bonjour<br/> Votre mail a bien été mis a jour  <br/> Desormais utilsez votre nouveau mail ${data?.email} pour vous Connecter <br/> <br/> `,
      }),
    });

    return {
      success: true,
      message: 'Email updated with Success',
    };
  }

  return {
    success: false,
    errors: {
      email: ['Email does not match user account'],
    },
  };
}
