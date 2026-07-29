import { z } from 'zod';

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

export type SignUpActionState = {
  fields?: {
    email?: string;
    password?: string;
  };
  errors?: {
    email?: string[];
    password?: string[];
  };
  success?: boolean;
  submiterror?: boolean;
};
