'use server';

import { updateGroup } from '@/src/app/datas/data';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
//import { ToastOptions } from 'nextjs-toast-notify';

export type EditActionState = {
  success?: boolean;
  message?: string;

  errors?: {
    name?: string[];
    description?: string[];
  };
};

const EditPostSchema = z.object({
  id: z.number(),
  name: z.string().min(3, 'Name must contain at least 3 characters'),

  description: z
    .string()
    .min(10, 'Description must contain at least 10 characters'),
});

export async function EditPostAction(
  prevState: EditActionState | null,
  formData: FormData,
): Promise<EditActionState> {
  try {
    const rawData = {
      id: Number(formData.get('id')),
      name: String(formData.get('name')),
      description: String(formData.get('description')),
    };

    // ✅ Validation Zod
    const validatedFields = EditPostSchema.safeParse(rawData);

    // ❌ Erreurs validation
    if (!validatedFields.success) {
      return {
        success: false,
        message: 'Validation error',

        errors: validatedFields.error.flatten().fieldErrors,
      };
    }

    // ✅ Data validée
    const { id, name, description } = validatedFields.data;

    await updateGroup(Number(id), String(name), String(description));

    revalidatePath(`/userboard/update-mygroup/${id}`);

    return {
      success: true,
      message: '✅ Group updated successfully',
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: '❌ Error while updating group',
    };
  }
}
