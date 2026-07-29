/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import React, { JSX, useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { loginAction } from './action';
import { useSession } from 'next-auth/react';
import {
  renewEmailSchema,
  renewPswdSchema,
  securityQuestionSchema,
} from '@/src/app/datas/definitions';
import { QuestionAction } from './action2';

type EmailFormState = {
  success?: boolean;
  message?: string[] | { question?: string; id?: number };
  errors?: {
    email?: string[];
  };
};

type QuestionFormState = {
  success?: boolean;
  message?: string;
  errors?: {
    question?: string[];
  };
};

type EmailFieldName = keyof typeof renewEmailSchema.shape;
type QuestionFieldName = keyof typeof securityQuestionSchema.shape;

type EmailErrors = {
  [K in EmailFieldName]?: string[];
};

type QuestionErrors = {
  [K in QuestionFieldName]?: string[];
};

export function ForgetPassword() {
  const emailInitialState: EmailFormState = {
    success: false,
  };

  const questionInitialState: QuestionFormState = {
    success: false,
  };

  const [state, formAction] = useActionState(loginAction, emailInitialState);
  const [questionState, questionAction] = useActionState(
    QuestionAction,
    questionInitialState,
  );
  //const router = useRouter();

  useEffect(() => {
    if (state?.success) {
      console.log('🔥🔥🔥Login successful');
      // window.location.reload();   // 🔥 redirige vers home
      // router.push("http://localhost:3000/");
    }
  }, [state?.success]);

  const [formValues, setFormValues] = useState({
    email: '',
    question: '',
  });

  const formRef = useRef<HTMLFormElement>(null);

  const [emailErrors, setEmailErrors] = useState<EmailErrors>({});
  const [questionErrors, setQuestionErrors] = useState<QuestionErrors>({});
  //const[motDePasse , setMotDePasse] = useState("");

  // 🔥 validation instantanée
  const validateEmail = (fieldName: string, value: string) => {
    const result = renewEmailSchema.shape.email.safeParse(value);

    if (!result.success) {
      setEmailErrors({
        email: result.error.issues.map((err) => err.message),
      });
    } else {
      setEmailErrors({});
    }
  };

  const validateQuestion = (fieldName: string, value: string) => {
    const result = securityQuestionSchema.shape.question.safeParse(value);

    if (!result.success) {
      setQuestionErrors({
        question: result.error.issues.map((err) => err.message),
      });
    } else {
      setQuestionErrors({});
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
            <h1 className="mb-3 text-2xl">Renouveler le Mot de Passe</h1>
            <form ref={formRef} action={formAction} noValidate>
              <div className="w-full">
                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    email
                  </label>
                  <input
                    name="email"
                    defaultValue={formValues.email}
                    onBlur={(e) => validateEmail('email', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setFormValues((prev) => ({
                        ...prev,
                        email: value,
                      }));

                      validateEmail('email', value);
                    }}
                    className={
                      emailErrors.email || state?.errors?.email
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {emailErrors.email ? (
                    <span className="text-red-600">{emailErrors.email[0]}</span>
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
                {/*<span>{state?.message ?  state?.message : ""}</span>*/}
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

        {state?.success && !questionState?.success && (
          <form ref={formRef} action={questionAction} noValidate>
            <div>
              {state?.message && (
                <div>
                  {typeof state?.message === 'string' ? (
                    state?.message
                  ) : Array.isArray(state?.message) ? (
                    state?.message.map((msg, i) => <div key={i}>{msg}</div>)
                  ) : (
                    // message is the object type
                    <label>
                      {state?.message.question && (
                        <p>{state?.message.question}</p>
                      )}
                      {state?.message.id && <p>ID: {state?.message.id}</p>}
                    </label>
                  )}
                </div>
              )}
              <input
                name="question"
                defaultValue={formValues.question}
                onBlur={(e) => validateQuestion('question', e.target.value)}
                onChange={(e) => {
                  const value = e.target.value;

                  setFormValues((prev) => ({
                    ...prev,
                    question: value,
                  }));

                  validateQuestion('question', value);
                }}
                className={
                  questionErrors.question || questionState?.errors?.question
                    ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                    : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                }
              />
              {questionErrors.question ? (
                <span className="text-red-600">
                  {questionErrors.question[0]}
                </span>
              ) : questionState?.errors?.question &&
                questionState.errors.question.length > 0 ? (
                <span className="text-red-600">
                  {questionState.errors.question[0]}
                </span>
              ) : null}
            </div>

            {state?.message &&
              typeof state.message === 'object' &&
              !Array.isArray(state.message) && (
                <input type="hidden" value={state.message.id || ''} name="id" />
              )}

            <button
              type="submit"
              className="mt-4 w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors flex items-center justify-center"
            >
              Renew password
            </button>
          </form>
        )}

        <div
          dangerouslySetInnerHTML={{
            __html:
              questionState?.success && state?.success
                ? questionState?.message
                : '',
          }}
        />
      </div>
    </div>
  );
}

export default ForgetPassword;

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
