'use server';

import { auth } from '@/auth';
import { fetchCustomerById, updateProfil } from '@/src/app/datas/data';
import { checkProfilSchema } from '@/src/app/datas/definitions';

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
      const completeData = await updateProfil(Number(userId), validatedData);

      console.log('completeData ', completeData);

      return {
        success: true,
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
