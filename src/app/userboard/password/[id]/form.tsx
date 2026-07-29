/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import React, { JSX, useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { loginAction } from './action';
import { useSession } from 'next-auth/react';
import { z } from 'zod';

export const loginSchema = z.object({
  oldPassword: z
    .string()
    .min(7, 'Password must not be lesser than 3 characters')
    .max(16, 'Password must not be greater than 16 characters')
    .regex(/[a-zA-Z]/, 'Contain at least one letter.')
    .regex(/[0-9]/, 'Contain at least one number.')
    .regex(/[^a-zA-Z0-9]/, 'Contain at least one special character.'),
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
    oldPassword?: string;
    password?: string;
  };
  errors?: {
    oldPassword?: string[];
    password?: string[];
  };
  success?: boolean;
  submiterror?: boolean;
};

type FormState = {
  success?: boolean;
  errors?: {
    oldPassword?: string[];
    password?: string[];
  };
  values?: {
    oldPassword?: string;
    password?: string;
  };
};

type FieldName = keyof typeof loginSchema.shape;

type ClientErrors = {
  [K in FieldName]?: string[];
};

export function ModifyPassword({ id }: { id: string }) {
  console.log('🚀 ~ file: form.tsx:24 ~ ModifyPassword ~ id:', id);

  const { data: session, status } = useSession();

  const initialState: FormState = {};

  const [state, formAction] = useActionState(loginAction, initialState);

  //const router = useRouter();

  useEffect(() => {
    if (state?.success) {
      console.log('🔥🔥🔥Login successful');
      // window.location.reload();   // 🔥 redirige vers home
      // router.push("http://localhost:3000/");
    }
  }, [state?.success]);

  const [formValues, setFormValues] = useState({
    oldPassword: '',
    password: '',
  });

  const formRef = useRef<HTMLFormElement>(null);

  const [clientErrors, setClientErrors] = useState<ClientErrors>({});
  //const[motDePasse , setMotDePasse] = useState("");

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
  /*
 if (session) {
    return (
      <div className="p-6">
        <h1 className="text-2xl text-green-500">
          Vous êtes déjà connecté
        </h1>

        <p>Bienvenue {session.user?.email}</p>
      </div>
    );
  }

  */

  return (
    <div className="w-full h-screen flex">
      <div className="bg-white max-w-lg mx-auto p-8 md:p-12 my-10 rounded-lg shadow-2xl place-self-center">
        {!state?.success && (
          <div className="flex-1 rounded-lg bg-gray-50 px-6 pb-4 pt-8">
            <h1 className="mb-3 text-2xl">Modifier le Mot de Passe</h1>
            <form ref={formRef} action={formAction} noValidate>
              <div className="w-full">
                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Ancien Password
                  </label>
                  <input
                    name="oldPassword"
                    defaultValue={formValues.oldPassword}
                    onBlur={(e) => validateField('oldPassword', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setFormValues((prev) => ({
                        ...prev,
                        oldPassword: value,
                      }));

                      validateField('oldPassword', value);
                    }}
                    className={
                      clientErrors.oldPassword || state?.errors?.oldPassword
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.oldPassword ? (
                    <span className="text-red-600">
                      {clientErrors.oldPassword[0]}
                    </span>
                  ) : state?.errors?.oldPassword ? (
                    <span className="text-red-600">
                      {state.errors.oldPassword[0]}
                    </span>
                  ) : null}
                </div>

                <div className="mt-4">
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Nouveau Password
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
                <span>
                  {state?.success ? 'Password updated congratulation! !' : ''}
                </span>
              </div>

              <button
                type="submit"
                className="mt-4 w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors flex items-center justify-center"
              >
                Renew password
              </button>
            </form>
          </div>
        )}
        <div>{state?.success ? 'Password updated ' : ''}</div>
      </div>
    </div>
  );
}

export default ModifyPassword;

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
      type="submit"
      disabled={pending}
    >
      {pending ? 'Sending...' : 'Send'}
    </button>
  );
}
