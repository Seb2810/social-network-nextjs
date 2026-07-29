/* eslint-disable @typescript-eslint/no-explicit-any */
'use server';
import { siteTitleSchema } from '@/src/app/datas/definitions';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function AddTitle(data: any) {
  console.log('payload received', data);

  const session = await auth();

  console.log('session from sendData', session);

  // server action - remove client-side hooks

  if (!session) {
    return {
      success: false,
      message: 'User not authenticated',
    };
  }
  console.log('👉formData title', data?.title);

  const validatedContactFormData = siteTitleSchema.safeParse(data);

  console.log(validatedContactFormData?.data);

  if (!validatedContactFormData.success) {
    const formFieldErrors = validatedContactFormData.error.flatten();

    return {
      errors: {
        // zod.flatten() returns { formErrors: string[]; fieldErrors: Record<string, string[]> }
        title: formFieldErrors.fieldErrors?.title?.[0],
      },
    };
  } else {
    console.log(
      '😂validatedContactFormData success',
      validatedContactFormData.data,
    );

    const { title } = validatedContactFormData.data;

    console.log('🍾 validatedContactFormData title', title);

    //create or update title in db

    try {
      const existing = await prisma.title.findFirst();

      if (existing) {
        await prisma.title.update({
          where: {
            id: existing.id,
          },
          data: {
            title,
          },
        });
      } else {
        await prisma.title.create({
          data: {
            title,
          },
        });
      }
      //  console.log('Title updated:', newTitle);

      return {
        success: true,
        message: 'Title added successfully',
        data: title,
      };
    } catch (error) {
      console.error('Error creating title:', error);
      return {
        success: false,
        message: 'Failed to add title',
      };
    }
  }
}
