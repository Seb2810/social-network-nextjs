/* eslint-disable @typescript-eslint/no-explicit-any */

/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';

import React, { JSX, useActionState, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useFormStatus } from 'react-dom';
import { loginAction } from './action';
import { useSession } from 'next-auth/react';
import {
  checkProfilSchema,
  questionSchema,
  questionSchemaInput,
} from '@/src/app/datas/definitions';
import { QuestionAction } from './actionVerif';
import Link from 'next/link';

type QuestionFormState = {
  success: boolean;
  message?: string | string[];
  errors?: Record<string, string[]>;
};

type QuestionFieldName = keyof typeof questionSchema.shape;

type QuestionErrors = {
  [K in QuestionFieldName]?: string[];
};

type FormState = {
  success: boolean;
  message: string;
  errors?: Record<string, string[]>;
};

type FieldName = keyof typeof checkProfilSchema.shape;

type ClientErrors = {
  [K in FieldName]?: string[];
};

export function SaveProfil({ id }: { id: string }) {
  console.log('🚀 ~ file: form.tsx:24 ~ ModifyPassword ~ id:', id);

  const { data: session, status } = useSession();

  const userId = session?.user.id;

  const questionInitialState: QuestionFormState = {
    success: false,
  };

  const profilInitialState: FormState = {
    success: false,
    message: '',
  };
  //const initialState: FormState = {};
  // setFormValues
  const [state, formAction] = useActionState(loginAction, profilInitialState);

  const [questionState, questionAction] = useActionState(
    QuestionAction,
    questionInitialState,
  );
  //const router = useRouter();

  useEffect(() => {
    if (state?.success) {
      console.log('🔥🔥🔥profil complete');
      // window.location.reload();   // 🔥 redirige vers home
      // router.push("http://localhost:3000/");
    }
  }, [state?.success]);

  const [formValues, setFormValues] = useState({
    civility: '',
    name: '',
    surname: '',
    numero: '',
    street: '',
    town: '',
    zipCode: '',
    age: '',
    interest: '',
  });

  const [question, setQuestion] = useState<{ question: string }>({
    question: '',
  });

  const formRef = useRef<HTMLFormElement>(null);

  const [clientErrors, setClientErrors] = useState<ClientErrors>({});
  const [questionErrors, setQuestionErrors] = useState<QuestionErrors>({});

  // 🔥 validation instantanée
  const validateField = (name: FieldName, value: string) => {
    const result = checkProfilSchema.shape[name].safeParse(value);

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

  const validateQuestion = (value: string) => {
    //Expected object, received string => const result = questionSchema.safeParse(value)
    const result = questionSchema.safeParse({
      question: value,
    });

    if (!result.success) {
      setQuestionErrors({
        question: result.error.issues.map((err: any) => err.message),
      });
    } else {
      setQuestionErrors({});
    }
  };

  // loading session
  if (status === 'loading') {
    return <p>Loading...</p>;
  }

  return (
    <div className="">
      <div className="bg-white max-w-lg mx-auto p-8 md:p-12 my-10 rounded-lg shadow-2xl place-self-center">
        {!state?.success && (
          <div className="flex-1 rounded-lg bg-gray-50 px-6 pb-4 pt-8">
            <h1 className="mb-3 text-2xl">Completer mon profil</h1>
            <form ref={formRef} action={formAction} noValidate>
              <div className="w-full">
                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    civilité
                  </label>
                  <select
                    name="civility"
                    onBlur={(e) => validateField('civility', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setFormValues((prev) => ({
                        ...prev,
                        civility: value,
                      }));

                      validateField('civility', value);
                    }}
                    className={
                      clientErrors.civility || state?.errors?.civility
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  >
                    <option value="Mr">Mr</option>
                    <option value="Mme">Mme</option>
                  </select>

                  {clientErrors.civility ? (
                    <span className="text-red-600">
                      {clientErrors.civility[0]}
                    </span>
                  ) : state?.errors?.civility ? (
                    <span className="text-red-600">
                      {state.errors.civility[0]}
                    </span>
                  ) : null}
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Nom
                  </label>
                  <input
                    type="text"
                    name="name"
                    defaultValue={formValues.name}
                    onBlur={(e) => validateField('name', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setFormValues((prev) => ({
                        ...prev,
                        name: value,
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
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Prénom
                  </label>
                  <input
                    type="text"
                    name="surname"
                    defaultValue={formValues.surname}
                    onBlur={(e) => validateField('surname', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setFormValues((prev) => ({
                        ...prev,
                        surname: value,
                      }));

                      validateField('surname', value);
                    }}
                    className={
                      clientErrors.surname || state?.errors?.surname
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.surname ? (
                    <span className="text-red-600">
                      {clientErrors.surname[0]}
                    </span>
                  ) : state?.errors?.surname ? (
                    <span className="text-red-600">
                      {state.errors.surname[0]}
                    </span>
                  ) : null}
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Numéro de rue
                  </label>
                  <input
                    type="text"
                    name="numero"
                    defaultValue={formValues.numero}
                    onBlur={(e) => validateField('numero', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setFormValues((prev) => ({
                        ...prev,
                        numero: value,
                      }));

                      validateField('numero', value);
                    }}
                    className={
                      clientErrors.numero || state?.errors?.numero
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.numero ? (
                    <span className="text-red-600">
                      {clientErrors.numero[0]}
                    </span>
                  ) : state?.errors?.numero ? (
                    <span className="text-red-600">
                      {state.errors.numero[0]}
                    </span>
                  ) : null}
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Rue
                  </label>
                  <input
                    type="text"
                    name="street"
                    defaultValue={formValues.street}
                    onBlur={(e) => validateField('numero', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setFormValues((prev) => ({
                        ...prev,
                        street: value,
                      }));

                      validateField('street', value);
                    }}
                    className={
                      clientErrors.street || state?.errors?.street
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.street ? (
                    <span className="text-red-600">
                      {clientErrors.street[0]}
                    </span>
                  ) : state?.errors?.street ? (
                    <span className="text-red-600">
                      {state.errors.street[0]}
                    </span>
                  ) : null}
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Ville
                  </label>
                  <input
                    type="text"
                    name="town"
                    defaultValue={formValues.town}
                    onBlur={(e) => validateField('town', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setFormValues((prev) => ({
                        ...prev,
                        town: value,
                      }));

                      validateField('town', value);
                    }}
                    className={
                      clientErrors.town || state?.errors?.town
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.town ? (
                    <span className="text-red-600">{clientErrors.town[0]}</span>
                  ) : state?.errors?.town ? (
                    <span className="text-red-600">{state.errors.town[0]}</span>
                  ) : null}
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Code Postal
                  </label>
                  <input
                    type="text"
                    name="zipCode"
                    defaultValue={formValues.zipCode}
                    onBlur={(e) => validateField('zipCode', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setFormValues((prev) => ({
                        ...prev,
                        zipCode: value,
                      }));

                      validateField('zipCode', value);
                    }}
                    className={
                      clientErrors.zipCode || state?.errors?.zipCode
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.zipCode ? (
                    <span className="text-red-600">
                      {clientErrors.zipCode[0]}
                    </span>
                  ) : state?.errors?.zipCode ? (
                    <span className="text-red-600">
                      {state.errors.zipCode[0]}
                    </span>
                  ) : null}
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Age
                  </label>
                  <input
                    type="text"
                    name="age"
                    defaultValue={formValues.age}
                    onBlur={(e) => validateField('age', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setFormValues((prev) => ({
                        ...prev,
                        age: value,
                      }));

                      validateField('age', value);
                    }}
                    className={
                      clientErrors.age || state?.errors?.age
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.age ? (
                    <span className="text-red-600">{clientErrors.age[0]}</span>
                  ) : state?.errors?.age ? (
                    <span className="text-red-600">{state.errors.age[0]}</span>
                  ) : null}
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    interest
                  </label>
                  <input
                    type="text"
                    name="interest"
                    defaultValue={formValues.interest}
                    onBlur={(e) => validateField('age', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setFormValues((prev) => ({
                        ...prev,
                        interest: value,
                      }));

                      validateField('age', value);
                    }}
                    className={
                      clientErrors.interest || state?.errors?.interest
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.interest ? (
                    <span className="text-red-600">
                      {clientErrors.interest[0]}
                    </span>
                  ) : state?.errors?.interest ? (
                    <span className="text-red-600">
                      {state.errors.interest[0]}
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
                  {state?.success ? 'Profil complete congratulation! !' : ''}
                </span>
                <span>{state?.message ? state?.message : ''}</span>
              </div>

              <SubmitButton />
            </form>
          </div>
        )}
        <div>
          {state?.success && !questionState?.success && (
            <form ref={formRef} action={questionAction} noValidate>
              <div>
                <label>confirm</label>
              </div>

              <input
                name="question"

                onBlur={(e) => validateQuestion(e.target.value)}
                onChange={(e) => {
                  const value = e.target.value;

                  setQuestion((prev) => ({
                    ...prev,
                    question: value,
                  }));

                  validateQuestion(value);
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

              <input type="hidden" value={userId} name="id" />

              <button
                type="submit"
                className="mt-4 w-full bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition-colors flex items-center justify-center"
              >
                complete profile
              </button>
            </form>
          )}
        </div>
        <div>
          {questionState?.success && (
            <div className="flex flex-col justify-center items-center">
              <div className="font-semibold text-blue-500">
                ☑️ Profil Vérifié
              </div>
              <div className="text-gray-500 mt-5">
                <Link href={`/userboard/parameters/${id}`}>↩ Retour</Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SaveProfil;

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
