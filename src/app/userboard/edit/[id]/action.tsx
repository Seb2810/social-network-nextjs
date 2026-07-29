'use server';

import { updatePost } from '@/src/app/datas/data';
import { z } from 'zod';
import { revalidatePath } from 'next/cache';
//import { ToastOptions } from 'nextjs-toast-notify';

export type EditActionState = {
  success?: boolean;
  message?: string;

  errors?: {
    title?: string[];
    content?: string[];
  };
};

const EditPostSchema = z.object({
  id: z.number(),
  title: z.string().min(3, 'Title must contain at least 3 characters'),

  content: z.string().min(10, 'Content must contain at least 10 characters'),
});

export async function EditPostAction(
  prevState: EditActionState | null,
  formData: FormData,
): Promise<EditActionState> {
  try {
    const rawData = {
      id: Number(formData.get('id')),
      title: String(formData.get('title')),
      content: String(formData.get('content')),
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
    const { id, title, content } = validatedFields.data;

    await updatePost({
      id,
      title,
      content,
    });

    revalidatePath(`/userboard/edit/${id}`);

    return {
      success: true,
      message: '✅ Article updated successfully',
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: '❌ Error while updating article',
    };
  }
}
