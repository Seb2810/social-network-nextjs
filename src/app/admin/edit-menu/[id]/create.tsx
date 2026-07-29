'use client';

import { useActionState, useEffect, useState } from 'react';
import { createMenu } from './createAction';
import { z } from 'zod';

export const SignUpSchema = z.object({
  name: z.string(),
  link: z.string(),
});

type FormState = {
  success?: boolean;
  errors?: {
    name?: string[];
    link?: string[];
  };
  values?: {
    name?: string;
    link?: string;
  };
};
type FieldName = keyof typeof SignUpSchema.shape;

type ClientErrors = {
  [K in FieldName]?: string[];
};

export default function CreateData() {
  const initialState: FormState = {};
  const [state, action] = useActionState(createMenu, initialState);

  useEffect(() => {
    if (state?.success) {
      console.log('🔥🔥🔥Login successful');
      // window.location.reload();   // 🔥 redirige vers home
      // router.push("http://localhost:3000/");
    }
  }, [state?.success]);

  const [formValues, setFormValues] = useState({
    name: '',
    link: '',
  });

  const [clientErrors, setClientErrors] = useState<ClientErrors>({});
  //const[motDePasse , setMotDePasse] = useState("");

  // 🔥 validation instantanée
  const validateField = (name: FieldName, value: string) => {
    const result = SignUpSchema.shape[name].safeParse(value);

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

  return (
    <form action={action}>
      <div>
        <label htmlFor="username">Username:</label>
        <input
          type="text"
          name="name"
          value={formValues.name}
          onBlur={(e) => validateField('name', e.target.value)}
          onChange={(e) => {
            const value = e.target.value;

            setFormValues((prev) => ({
              ...prev,
              oldPassword: value,
            }));

            validateField('name', value);
          }}
          className={
            clientErrors.name || state?.errors?.name
              ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
              : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
          }
        />
        {clientErrors.name ? (
          <span className="text-red-600">{clientErrors.name[0]}</span>
        ) : state?.errors?.name ? (
          <span className="text-red-600">{state.errors.name[0]}</span>
        ) : null}
      </div>

      <div>
        <label htmlFor="password">Link:</label>
        <input
          type="text"
          name="link"
          value={formValues.link}
          onBlur={(e) => validateField('link', e.target.value)}
          onChange={(e) => {
            const value = e.target.value;

            setFormValues((prev) => ({
              ...prev,
              oldPassword: value,
            }));

            validateField('link', value);
          }}

          className={
            clientErrors.link || state?.errors?.link
              ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
              : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
          }
        />
        {clientErrors.link ? (
          <span className="text-red-600">{clientErrors.link[0]}</span>
        ) : state?.errors?.link ? (
          <span className="text-red-600">{state.errors.link[0]}</span>
        ) : null}
      </div>

      <div
        className="flex h-8 items-end space-x-1"
        aria-live="polite"
        aria-atomic="true"
      >
        <span>{state?.errors ? 'Errors in fields please check' : ''}</span>
        <span>{state?.success ? 'Champ ajouté félicitation !' : ''}</span>
      </div>
      <input type="submit" value="Create Menu" />
    </form>
  );
}
