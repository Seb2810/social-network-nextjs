'use server';

import { auth } from '@/auth';
import { fetchCustomerById, completeProfil } from '@/src/app/datas/data';
import { checkProfilSchema } from '@/src/app/datas/definitions';
import { saveVerificationCode } from './helper';

function generateRandom(): string {
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const specialChars = '!@#$%&*?';
  const allChars = uppercase + lowercase + numbers + specialChars;

  // Ensure at least one of each required type
  let password = '';
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += specialChars[Math.floor(Math.random() * specialChars.length)];

  // Fill remaining 7 characters with random characters from all sets
  for (let i = password.length; i < 12; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }

  // Shuffle to randomize character positions
  return password
    .split('')
    .sort(() => Math.random() - 0.5)
    .join('');
}

type FormState = {
  errors?: {
    civility?: string; // ✅ Change from string[] to string
    name?: string;
    surname?: string;
    numero?: string;
    street?: string;
    town?: string;
    zipCode?: string;
    age?: string;
    interest?: string;
  };
  values?: Record<string, FormDataEntryValue>;
  success?: boolean;
  message?: string;
};

export async function loginAction(
  prevState: FormState,
  formData: FormData,
  //success?:boolean
): Promise<FormState> {
  const data = {
    civility: String(formData.get('civility') || ''),
    name: String(formData.get('name') || ''),
    surname: String(formData.get('surname') || ''),
    numero: String(formData.get('numero') || ''),
    street: String(formData.get('street') || ''),
    town: String(formData.get('town') || ''),
    zipCode: String(formData.get('zipCode') || ''),
    age: String(formData.get('age') || ''),
    interest: String(formData.get('interest') || ''),
  };

  const session = await auth();
  //id session
  const userId = session?.user?.id;

  const parsed = checkProfilSchema.safeParse(data);

  if (!parsed.success) {
    const flatErrors = parsed.error.flatten().fieldErrors;

    return {
      errors: {
        civility: flatErrors.civility?.[0], // Get first error message
        name: flatErrors.name?.[0],
        surname: flatErrors.surname?.[0],
        numero: flatErrors.numero?.[0],
        street: flatErrors.street?.[0],
        town: flatErrors.town?.[0],
        zipCode: flatErrors.zipCode?.[0],
        age: flatErrors.age?.[0],
        interest: flatErrors.interest?.[0],
      },
      values: data,
      success: false,
    };
  }
  if (Number(data.age) < 18) {
    return {
      success: false,
      errors: {
        age: 'vous devez avoir 18 ans',
      },
    };
  }

  const user = await fetchCustomerById(Number(userId));

  if (user) {
    const validatedData = parsed.data;

    console.log(validatedData.interest);

    try {
      const completeData = await completeProfil(Number(userId), validatedData);

      console.log('completeData ', completeData);

      const code = generateRandom();

      console.log('code ', code);

      await saveVerificationCode(Number(userId), code);

      //send mail wit pswd
      await fetch(`${process.env.NEXT_PUBLIC_APP_URL}/api/contact-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: session?.user?.name,
          email: session?.user?.email,
          // address: session?.user?.email, temporairement
          address: 'seb.collinet01@gmail.com',
          subject: 'Code de vérification du profil',
          message: `Bonjour ${session?.user?.name} <br/> Vous trouverez le code de verification ci-dessous <br/> ${code} <br/> <br/> Merci de bien vouloir renseigner le formulaire <br/> <br/> `,
        }),
      });
      return {
        success: true,
        message: 'Un mail de verification a été envoyé',
      };
    } catch (err) {
      console.error('Database Error:', err);

      return {
        success: false,
      };
      // throw new Error("Failed to update password.");
    }
  }
}
