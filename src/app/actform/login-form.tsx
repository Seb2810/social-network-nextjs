'use client';
import Link from 'next/link';
import { useActionState, useEffect, useRef, useState } from 'react';
import { loginAction } from './action';
import { loginSchema } from './auth-validation';
import { signIn } from 'next-auth/react';
//import { useSession } from "next-auth/react";
//import { useRouter } from "next/navigation";
import { useSession } from 'next-auth/react';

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

type FieldName = keyof typeof loginSchema.shape;

type ClientErrors = {
  [K in FieldName]?: string[];
};

export function LoginForm() {
  const { data: session, status } = useSession();

  const initialState: FormState = {};

  const [state, formAction] = useActionState(loginAction, initialState);

  //const router = useRouter();

  useEffect(() => {
    if (state?.success) {
      console.log('🔥🔥🔥Login successful');
      window.location.reload(); // 🔥 redirige vers home
      // router.push("http://localhost:3000/");
    }
  }, [state?.success]);

  const [formValues, setFormValues] = useState({
    email: '',
    password: '',
  });

  const formRef = useRef<HTMLFormElement>(null);

  const [clientErrors, setClientErrors] = useState<ClientErrors>({});

  // 🔥 validation instantanée
  const validateField = (name: FieldName, value: string) => {
    const result = loginSchema.shape[name].safeParse(value);

    if (!result.success) {
      const error = result.error.issues.map((err) => err.message);

      console.log('validation error for field ', name, ' : ', error);

      setClientErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    } else {
      setClientErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  // loading session
  if (status === 'loading') {
    return <p>Loading...</p>;
  }

  if (session) {
    return (
      <div className="p-6">
        <h1 className="text-2xl text-green-500">Vous êtes déjà connecté</h1>

        <p>Bienvenue {session.user?.email}</p>
      </div>
    );
  }

  return (
    <div className="w-full h-screen flex">
      <div className="bg-white max-w-lg mx-auto p-8 md:p-12 my-10 rounded-lg shadow-2xl place-self-center">
        <div className="flex-1 rounded-lg bg-gray-50 px-6 pb-4 pt-8">
          <h1 className="mb-3 text-2xl">Please Login to continue</h1>
          <form ref={formRef} action={formAction} noValidate>
            <div className="w-full">
              <div>
                <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                  Email
                </label>
                <input
                  name="email"
                  defaultValue={formValues.email}
                  onBlur={(e) => validateField('email', e.target.value)}
                  onChange={(e) => {
                    const value = e.target.value;

                    setFormValues((prev) => ({
                      ...prev,
                      email: value,
                    }));

                    validateField('email', value);
                  }}
                  className={
                    clientErrors.email || state?.errors?.email
                      ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                      : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                  }
                />
                {clientErrors.email ? (
                  <span className="text-red-600">{clientErrors.email[0]}</span>
                ) : state?.errors?.email ? (
                  <span className="text-red-600">{state.errors.email[0]}</span>
                ) : null}
              </div>

              <div className="mt-4">
                <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                  Password
                </label>
                <input
                  name="password"
                  defaultValue={formValues.password}
                  type="password"
                  onBlur={(e) => validateField('password', e.target.value)}
                  onChange={(e) => {
                    const value = e.target.value;

                    setFormValues((prev) => ({
                      ...prev,
                      password: value,
                    }));

                    validateField('password', value);
                  }}
                  className={
                    clientErrors.password || state?.errors?.password
                      ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                      : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                  }
                />

                {clientErrors.password ? (
                  <span className="text-red-600">
                    {clientErrors.password[0]}
                  </span>
                ) : state?.errors?.password ? (
                  <span className="text-red-600">
                    {state.errors.password[0]}
                  </span>
                ) : null}
              </div>
            </div>

            <div
              className="flex h-8 items-end space-x-1"
              aria-live="polite"
              aria-atomic="true"
            >
              <span>
                {state?.errors ? 'Errors in fields please check' : ''}
              </span>
              <span>{state?.success ? 'Thanks for Submitted !' : ''}</span>
            </div>

            <button
              type="submit"
              className="mt-4 w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors flex items-center justify-center"
            >
              Log in
            </button>

            <button
              onClick={() => signIn('google')}
              className="mt-2 w-full bg-red-500 text-white py-2 rounded"
            >
              Sign in with Google
            </button>
            <div className="flex items-center">
              <Link
                href="froget-password"
                className="inline-block text-sm underline mt-4"
              >
                Forgot your password?
              </Link>
            </div>

            <div
              className="flex h-4 items-end space-x-1 text-sm ml-auto mt-4"
              aria-live="polite"
              aria-atomic="true"
            >
              {' '}
              Not yet a Member ? &nbsp;{' '}
              <Link
                href="/login"
                replace
                className="font-medium text-blue-500 no-underline hover:underline"
              >
                {' '}
                Register Here{' '}
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
