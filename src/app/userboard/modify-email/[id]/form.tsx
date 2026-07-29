/* eslint-disable @typescript-eslint/no-explicit-any */

/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import React, { JSX, useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { loginAction } from './action';
import { useSession } from 'next-auth/react';
import { renewEmailSchema } from '@/src/app/datas/definitions';

export type SignUpActionState = {
  fields?: {
    oldEmail?: string;
    email?: string;
  };
  errors?: {
    oldEmail?: string[];
    email?: string[];
  };
  success?: boolean;
  submiterror?: boolean;
};

type FormState = {
  success?: boolean;
  message?: string;
  errors?: {
    oldEmail?: string[];
    email?: string[];
  };
  values?: {
    oldEmail?: string;
    email?: string;
  };
};

type FieldName = keyof typeof renewEmailSchema.shape;

type ClientErrors = {
  [K in FieldName]?: string[];
};

export function RenewEmail({ id }: { id: string }) {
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
    oldEmail: '',
    email: '',
  });

  const formRef = useRef<HTMLFormElement>(null);

  const [clientErrors, setClientErrors] = useState<ClientErrors>({});
  //const[motDePasse , setMotDePasse] = useState("");

  // 🔥 validation instantanée
  const validateField = (name: FieldName, value: string) => {
    const result = renewEmailSchema.shape[name].safeParse(value);

    if (!result.success) {
      const error = result.error.issues.map((err: any) => err.message);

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
            <h1 className="mb-3 text-2xl">Modifier mon email</h1>
            <form ref={formRef} action={formAction} noValidate>
              <div className="w-full">
                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Old email
                  </label>
                  <input
                    name="oldEmail"
                    defaultValue={formValues.oldEmail}
                    onBlur={(e) => validateField('oldEmail', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setFormValues((prev) => ({
                        ...prev,
                        oldEmail: value,
                      }));

                      validateField('oldEmail', value);
                    }}
                    className={
                      clientErrors.oldEmail || state?.errors?.oldEmail
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.oldEmail ? (
                    <span className="text-red-600">
                      {clientErrors.oldEmail[0]}
                    </span>
                  ) : state?.errors?.oldEmail ? (
                    <span className="text-red-600">
                      {state.errors.oldEmail[0]}
                    </span>
                  ) : null}
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    New email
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
                    <span className="text-red-600">
                      {clientErrors.email[0]}
                    </span>
                  ) : state?.errors?.email ? (
                    <span className="text-red-600">
                      {state.errors.email[0]}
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
                <span>{state?.message ? state?.message : ''}</span>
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
        <span>{state?.message ? state?.message : ''}</span>
      </div>
    </div>
  );
}

export default RenewEmail;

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
