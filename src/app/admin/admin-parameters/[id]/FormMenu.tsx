/* eslint-disable @typescript-eslint/no-explicit-any */
'use server';
import { siteMenuSchema } from '@/src/app/datas/definitions';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function AddMenu(data: any) {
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
  console.log('👉formData name', data?.name);

  const validatedContactFormData = siteMenuSchema.safeParse(data);

  console.log(validatedContactFormData?.data);

  if (!validatedContactFormData.success) {
    const formFieldErrors = validatedContactFormData.error.flatten();

    return {
      errors: {
        // zod.flatten() returns { formErrors: string[]; fieldErrors: Record<string, string[]> }
        name: formFieldErrors.fieldErrors?.name?.[0],
        link: formFieldErrors.fieldErrors?.link?.[0],
        icon: formFieldErrors.fieldErrors?.icon?.[0],
      },
    };
  } else {
    console.log(
      '😂validatedContactFormData success',
      validatedContactFormData.data,
    );

    const { name, link, icon } = validatedContactFormData.data;

    console.log('🍾 validatedContactFormData name', name);
    console.log('🍾 validatedContactFormData link', link);
    console.log('🍾 validatedContactFormData icon', icon);

    //create or update menu in db

    try {
      const menuCount = await prisma.menuTitle.count();

      console.log('Current menu count:', menuCount);

      if (menuCount >= 5) {
        return {
          success: false,
          message: 'Maximum number of menu items reached',
        };
      }

      await prisma.menuTitle.create({
        data: {
          name,
          link,
          icon,
        },
      });

      //  console.log('Title updated:', newTitle);

      return {
        success: true,
        message: 'Menu added successfully',
        data: { name, link, icon },
      };
    } catch (error) {
      console.error('Error creating menu:', error);
      return {
        success: false,
        message: 'Failed to add menu',
      };
    }
  }
}
