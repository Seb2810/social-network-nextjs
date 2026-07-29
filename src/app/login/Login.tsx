/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import React, { useActionState, useState } from 'react';
import { FormSchema } from './../api/definitions';
import { Child } from './Conditions';
import { FormState, sendEmail } from './FormField';
import Link from 'next/link';
import { Card, Checkbox, Typography, Tooltip } from '@material-tailwind/react';
import { useFormStatus } from 'react-dom';

type FieldName = keyof typeof FormSchema.shape;

type ClientErrors = {
  [K in FieldName]?: string[];
};

const initialState: FormState = {};

export const SimpleRegistrationForm: React.FC = () => {
  const [state, formAction] = useActionState(sendEmail, initialState);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [clientErrors, setClientErrors] = useState<ClientErrors>({});

  // 🔥 validation instantanée
  const validateField = (name: FieldName, value: string) => {
    const result = FormSchema.shape[name].safeParse(value);

    if (!result.success) {
      const error = result.error.flatten().formErrors;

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
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800">Register</h2>
      <p className="text-gray-600 mt-1 font-normal">
        Nice to meet you! Enter your details to register.
      </p>

      <form
        action={formAction}
        className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96"
      >
        <div className="mb-1 flex flex-col gap-6">
          <h3 className="text-lg font-bold text-gray-800">Name:</h3>

          <input
            name="name"
            defaultValue={state?.values?.name || ''}
            onBlur={(e) => validateField('name', e.target.value)}
            className={
              state?.errors?.name
                ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
            }
          />

          {clientErrors.name ? (
            <span className="text-red-600">{clientErrors.name[0]}</span>
          ) : state?.errors?.name ? (
            <span className="text-red-600">{state.errors.name[0]}</span>
          ) : null}

          <h3 className="text-lg  text-gray-800 font-bold">Email:</h3>
          <input
            name="email"
            defaultValue={state?.values?.email || ''}
            onBlur={(e) => validateField('email', e.target.value)}
            className={
              state?.errors?.email
                ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
            }
          />

          {clientErrors.email ? (
            <span className="text-red-600">{clientErrors.email[0]}</span>
          ) : state?.errors?.email ? (
            <span className="text-red-600">{state.errors.email[0]}</span>
          ) : null}

          <h3 className="text-lg  text-gray-800 font-bold">Password:</h3>
          <input
            name="password"
            defaultValue={state?.values?.password || ''}
            type="password"
            onBlur={(e) => validateField('password', e.target.value)}
            className={
              state?.errors?.password
                ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
            }
          />

          {clientErrors.password ? (
            <span className="text-red-600">{clientErrors.password[0]}</span>
          ) : state?.errors?.password ? (
            <span className="text-red-600">{state.errors.password[0]}</span>
          ) : null}
        </div>
        <Tooltip content="Please read before the Terms and Conditions">
          <div className="flex items-center gap-2 w-full">
            <input
              type="checkbox"
              checked={acceptedTerms}
              readOnly
              className="
    h-5
    w-5
    rounded
    border
    border-gray-300
    accent-blue-600
    cursor-pointer
  "
            />

            <h3 className="text-sm text-gray-800 leading-none mt-4 pt-4">
              I agree to the Terms and conditions
              <Child onAccept={() => setAcceptedTerms(true)} />
            </h3>
          </div>
        </Tooltip>

        {acceptedTerms != false ? <SubmitButton /> : <SubmitButtonNot />}

        <p className="text-gray-600 mt-4 text-center text-sm">
          Already have an account?{' '}
          <Link
            href="/"
            replace
            className="font-medium text-blue-500  no-underline hover:underline"
          >
            Sign In
          </Link>
        </p>

        {state?.success && <p className="text-green-600">{state.success}</p>}
      </form>
    </div>
  );
};
export default SimpleRegistrationForm;

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
      type="submit"
      disabled={pending}
    >
      {pending ? 'Sending...' : 'Send message'}
    </button>
  );
}

function SubmitButtonNot() {
  const { pending } = useFormStatus();

  return (
    <button
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline  opacity-50  cursor-not-allowed"
      type="submit"
      disabled={pending}
    >
      {pending ? 'Sending...' : 'Send message'}
    </button>
  );
}
