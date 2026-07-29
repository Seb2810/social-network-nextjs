import { z } from 'zod';
//import { FieldError, UseFormRegister } from "react-hook-form";

export type Customer = {
  id: string;
  name: string;
  email: string;
  password: string;
  image_url: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  password: any;
};

export type FormData = {
  id: string;
  name: string;
  email: string;
  password: string;
  //image_url: string;
};

export type SessionPayload = {
  userId: string;
  expiresAt?: Date;
};

export type JWT = {
  id: string;
  email: string;
};
export const FormSchema = z.object({
  name: z
    .string()
    .min(3, 'Username must not be lesser than 3 characters')
    .max(25, 'Username must not be greater than 25 characters')
    .regex(
      /^[a-zA-Z0-9_]+$/,
      'The username must contain only letters, numbers and underscore (_)',
    ),
  email: z.string().email('Invalid email. Email must be a valid email address'),
  password: z
    .string()
    .min(7, 'Password must not be lesser than 3 characters')
    .max(16, 'Password must not be greater than 16 characters')
    .regex(/[a-zA-Z]/, 'Contain at least one letter.')
    .regex(/[0-9]/, 'Contain at least one number.')
    .regex(/[^a-zA-Z0-9]/, 'Contain at least one special character.'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email. Email must be a valid email address'),
  password: z
    .string()
    .min(7, 'Password must not be lesser than 3 characters')
    .max(16, 'Password must not be greater than 16 characters')
    .regex(/[a-zA-Z]/, 'Contain at least one letter.')
    .regex(/[0-9]/, 'Contain at least one number.')
    .regex(/[^a-zA-Z0-9]/, 'Contain at least one special character.'),
});

export type IFormInput = z.infer<typeof FormSchema>;

export type ValidFieldNames = 'name' | 'email' | 'password';
