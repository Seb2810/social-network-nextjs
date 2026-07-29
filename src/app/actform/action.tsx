'use server';
//import "server-only";
import { loginSchema } from './auth-validation';
import { signIn } from '@/auth';

type FormState = {
  success?: boolean;
  errors?: {
    email?: string[];
    password?: string[];
  };
  values?: {
    email?: string;
    password?: string;
  };
};
export async function loginAction(
  prevState: FormState,
  formData: FormData,
  //success?:boolean
): Promise<FormState> {
  const data = {
    email: String(formData.get('email') || ''),
    password: String(formData.get('password') || ''),
  };

  const parsed = loginSchema.safeParse(data);

  if (!parsed.success) {
    const formFieldErrors = parsed.error.flatten().fieldErrors;
    return {
      errors: {
        email: formFieldErrors?.email,
        password: formFieldErrors?.password,
      },
      values: {
        email: data.email as string,
        password: data.password as string,
      },
    };
  } else {
    try {
      await signIn('credentials', {
        email: parsed.data.email,
        password: parsed.data.password,
        redirect: false,
      });
      return { success: true };
    } catch (error) {
      console.log('LOGIN ERROR:', error);

      return {
        success: false,
        errors: {
          email: ['Email ou mot de passe incorrect'],
          password: ['Email ou mot de passe incorrect'],
        },
        values: {
          email: data.email,
          password: '',
        },
      };
    }
  }
}
