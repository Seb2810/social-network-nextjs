'use server';
//import "server-only";
import { ModifyPasswordSchema } from '@/src/app/datas/definitions';

import bcrypt from 'bcryptjs';
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { fetchCustomerById } from '@/src/app/datas/data';

type FormState = {
  success?: boolean;
  errors?: {
    oldPassword?: string[];
    password?: string[];
  };
  values?: {
    oldPassword?: string;
    password?: string;
  };
};
export async function loginAction(
  prevState: FormState,
  formData: FormData,
  //success?:boolean
): Promise<FormState> {
  const data = {
    oldPassword: String(formData.get('oldPassword') || ''),
    password: String(formData.get('password') || ''),
  };

  const session = await auth(); // ✅ récup session serveur

  const userId = session?.user?.id;

  const parsed = ModifyPasswordSchema.safeParse(data);

  if (!parsed.success) {
    const formFieldErrors = parsed.error.flatten().fieldErrors;
    return {
      errors: {
        oldPassword: formFieldErrors?.oldPassword,
        password: formFieldErrors?.password,
      },
      values: {
        oldPassword: data.oldPassword as string,
        password: data.password as string,
      },
    };
  } else {
    try {
      // Use findFirst() to search by password (not a unique field)
      const userData = await prisma.user.findFirst({
        where: {
          id: Number(userId),
        },
      });

      if (!userData) {
        return {
          success: false,
          errors: {
            oldPassword: ['Utilisateur introuvable'],
          },
        };
      }

      //🌋 IMPORTANT bcrypt.compare(passwordEnClair, hashStocke)

      const pswdVerif = await bcrypt.compare(
        data.oldPassword,
        userData.password,
      );

      console.log('verrification password ', pswdVerif);

      if (!pswdVerif) {
        return {
          success: false,
          errors: {
            oldPassword: ['Old password is incorrect'],
          },
        };
      }
      const newHashedPassword = await bcrypt.hash(data.password, 10);

      const user = await fetchCustomerById(parseInt(userId));

      await prisma.user.update({
        where: {
          id: Number(userId),
        },
        data: {
          password: newHashedPassword,
        },
      });

      //🤖send mail wit pswd

      await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/contact-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: user?.name,
          address: user?.email,
          subject: 'Le Mot de passe a été mis à jour',
          message: `Bonjour ${user?.name}  <br/> Votre Mot de passe a bien été mis a jour  <br/> Desormais utilsez votre nouveau Mot de passe : ${data?.password} pour vous Connecter <br/> <br/> `,
        }),
      });

      return { success: true };
    } catch (err) {
      console.error('Database Error:', err);
      throw new Error('Failed to change password.');
    }
  }
}
