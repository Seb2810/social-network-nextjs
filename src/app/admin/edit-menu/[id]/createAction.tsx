'use server';

import { createMenuEntry } from '@/src/app/datas/data';
import { z } from 'zod';

const MenuSchema = z.object({
  name: z.string(),
  link: z.string(),
});

export type MenuActionState = {
  name?: string;
  link?: string;
  errors?: {
    name?: string[];
    link?: string[];
  };
  success?: boolean;
};

export async function createMenu(
  _prevState: MenuActionState,
  form: FormData,
): Promise<MenuActionState> {
  const name = form.get('name') as string;
  const link = form.get('link') as string;

  const validatedFields = MenuSchema.safeParse({
    name,
    link,
  });

  if (!validatedFields.success) {
    return {
      name,
      link,
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // process validated form inputs here
  const creation = await createMenuEntry(name, link);
  console.log('creation ', creation);
  //return { name, link };
}
