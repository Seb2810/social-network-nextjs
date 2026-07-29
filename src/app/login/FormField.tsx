/* eslint-disable @typescript-eslint/no-explicit-any */
'use server';
import { z } from 'zod';

import bcrypt from 'bcryptjs';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const contactFormSchema = z.object({
  name: z.string().trim().min(1, { message: 'Name field is required' }),
  email: z.string().email({ message: 'Invalid email address' }),
  password: z.string().trim().min(1, { message: 'Please type in a message' }),
});

export type FormState = {
  success?: string;
  errors?: {
    name?: string[];
    email?: string[];
    password?: string[];
  };
  values?: {
    name?: string;
    email?: string;
    password?: string;
  };
};

export type IFormInput = z.infer<typeof contactFormSchema>;

export async function sendEmail(
  prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const data = {
    name: String(formData.get('name') || ''),
    email: String(formData.get('email') || ''),
    password: String(formData.get('password') || ''),
  };

  const validatedContactFormData = contactFormSchema.safeParse(data);

  console.log(validatedContactFormData?.data);

  if (!validatedContactFormData.success) {
    const formFieldErrors =
      validatedContactFormData.error.flatten().fieldErrors;

    return {
      errors: {
        name: formFieldErrors?.name,
        email: formFieldErrors?.email,
        password: formFieldErrors?.password,
      },
      values: {
        name: data.name as string,
        email: data.email as string,
        password: data.password as string,
      },
    };
  } else {
    // Prepare data for insertion into the database
    const { name, email, password } = validatedContactFormData.data;

    console.log('validatedContactFormData name', name);
    console.log('validatedContactFormData email', email);
    console.log('validatedContactFormData password', password);

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return {
        errors: {
          email: ['User already exists'],
        },
        values: {
          name,
          email,
          password,
        },
      };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    try {
      await prisma.user.create({
        data: {
          name: name,
          email: email,
          password: hashedPassword,
          role: 'USER',
        },
      });

      // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (error: unknown) {
      console.log('Database insert Error:');
      //  throw new Error('Failed to fetch insert customers data.');
    }

    return {
      success: 'Your message was sent successfully!',
    };
  }
}
