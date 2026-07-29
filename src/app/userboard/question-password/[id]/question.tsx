'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { updateAction } from './update';
import { useSession } from 'next-auth/react';
import { questionEmailSchema } from '@/src/app/datas/definitions';
import Link from 'next/link';

type Question = {
  id: number;
  createdAt: Date;
  userId: number;
  question: string;
  answer: string;
};

export type SignUpActionState = {
  fields?: {
    question?: string;
    answer?: string;
  };
  errors?: {
    question?: string[];
    answer?: string[];
  };
  success?: boolean;
  submiterror?: boolean;
};

type FormState = {
  success?: boolean;
  message?: string;
  errors?: {
    question?: string[];
    answer?: string[];
  };
  values?: {
    question?: string;
    answer?: string;
  };
};

type FieldName = keyof typeof questionEmailSchema.shape;

type ClientErrors = {
  [K in FieldName]?: string[];
};

export default function Existing({
  id,
  question,
}: {
  id: string;
  question: Question;
}) {
  console.log('🛰️ id ', id);
  console.log('🛰️ question ', question);

  const { status } = useSession();

  const initialState: FormState = {};

  const [state, formAction] = useActionState(updateAction, initialState);

  const [modify, setModify] = useState(false);

  const [questions, setQuestions] = useState('');

  useEffect(() => {
    if (state?.success) {
      console.log('🔥🔥🔥Secure Update successful');
      // window.location.reload();   // 🔥 redirige vers home
      // router.push("http://localhost:3000/");
    }
  }, [state?.success]);

  const [formValues, setFormValues] = useState({
    question: '',
    answer: '',
  });

  const formRef = useRef<HTMLFormElement>(null);

  const [clientErrors, setClientErrors] = useState<ClientErrors>({});
  //const[motDePasse , setMotDePasse] = useState("");

  // 🔥 validation instantanée
  const validateField = (name: FieldName, value: string) => {
    const result = questionEmailSchema.shape[name].safeParse(value);

    if (!result.success) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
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

  function handleClick() {
    console.log('clicked modidy');
    setModify(true);
    console.log('modify ', modify);
  }

  return (
    <div>
      {modify === false && (
        <div className="max-w-2xl mx-auto mt-24">
          <div className="flex gap-3 bg-white border border-gray-300 rounded-xl overflow-hidden items-center justify-start">
            <div className="flex flex-col gap-2 py-2">
              <p className="text-xl font-bold">
                Question de sécurisation du Password
              </p>

              <p className="text-gray-500">
                Question :{' '}
                <span className="text-gray-800"> {question?.question} </span>
              </p>

              <p className="text-gray-500">
                Réponse :{' '}
                <span className="text-gray-800"> {question?.answer} </span>
              </p>

              <button onClick={handleClick}>Modifier</button>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white max-w-lg mx-auto p-8 md:p-12 my-10 rounded-lg shadow-2xl place-self-center">
        {modify === true && (
          <div className="flex-1 rounded-lg bg-gray-50 px-6 pb-4 pt-8">
            <h1 className="mb-3 text-2xl">Securiser le Mot de passe</h1>
            <form ref={formRef} action={formAction} noValidate>
              <div className="w-full">
                <div className="flex items-center mb-4">
                  <input
                    id="default-radio-1"
                    type="radio"
                    value=""
                    name="default-radio"
                    onChange={() => {
                      setQuestions('Le nom de jeune fille de votre mère');
                    }}

                    className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium 
     rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle 
     border border-default appearance-none"
                  />
                  <label
                    htmlFor="default-radio-1"
                    className="select-none ms-2 text-sm 
    font-medium text-heading"
                  >
                    Le nom de jeune fille de votre mère
                  </label>
                </div>
                <div className="flex items-center mt-3">
                  <input
                    id="default-radio-2"
                    type="radio"
                    value=""
                    name="default-radio"
                    onChange={() => {
                      setQuestions('Le nom de votre animal de compagnie');
                    }}
                    className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium 
    rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle 
    border border-default appearance-none"
                  />
                  <label
                    htmlFor="default-radio-2"
                    className="select-none ms-2 text-sm 
    font-medium text-heading"
                  >
                    Le nom de votre animal de compagnie
                  </label>
                </div>

                <div className="flex items-center mt-3">
                  <input
                    id="default-radio-3"
                    type="radio"
                    value=""
                    name="default-radio"
                    onChange={() => {
                      setQuestions('Votre livre préféré');
                    }}
                    className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium 
    rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle
     border border-default appearance-none"
                  />
                  <label
                    htmlFor="default-radio-2"
                    className="select-none ms-2 text-sm 
    font-medium text-heading"
                  >
                    Votre livre préféré
                  </label>
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Question
                  </label>
                  <input
                    name="question"
                    type="text"
                    value={questions}
                    onChange={(e) => {
                      const value = e.target.value;
                      setFormValues((prev) => ({
                        ...prev,
                        question: value,
                      }));

                      validateField('question', value);
                    }}
                    className={
                      clientErrors.question || state?.errors?.question
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.question ? (
                    <span className="text-red-600">
                      {clientErrors.question[0]}
                    </span>
                  ) : state?.errors?.question ? (
                    <span className="text-red-600">
                      {state.errors.question[0]}
                    </span>
                  ) : null}
                </div>

                <div>
                  <label className="mb-3 mt-5 block text-xs font-medium text-gray-900">
                    Réponse
                  </label>
                  <input
                    name="answer"
                    defaultValue={formValues.answer}
                    onBlur={(e) => validateField('answer', e.target.value)}
                    onChange={(e) => {
                      const value = e.target.value;

                      setFormValues((prev) => ({
                        ...prev,
                        answer: value,
                      }));

                      validateField('answer', value);
                    }}
                    className={
                      clientErrors.answer || state?.errors?.answer
                        ? 'bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full p-2.5'
                        : 'border border-gray-300 block w-full rounded-md px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-2 text-sm'
                    }
                  />
                  {clientErrors.answer ? (
                    <span className="text-red-600">
                      {clientErrors.answer[0]}
                    </span>
                  ) : state?.errors?.answer ? (
                    <span className="text-red-600">
                      {state.errors.answer[0]}
                    </span>
                  ) : null}
                </div>
              </div>

              <div
                className="flex h-8 items-end space-x-1"
                aria-live="polite"
                aria-atomic="true"
              >
                <span className="font-medium text-red-500">
                  {state?.errors ? 'Errors in fields please check' : ''}
                </span>
                {/* <span className="font-medium text-green-500">{state?.success ? "Enregristrement validé" : ""}</span>*/}
                <span>{state?.message ? state?.message : ''}</span>
              </div>

              <SubmitButton />
            </form>
          </div>
        )}
        <div className="font-semibold text-blue-500 ml-6">
          {state?.success ? '✔️ Mot de passe Sécurisé ' : ''}
        </div>
        <div className="font-medium text-gray-600 ml-6">
          {state?.success ? (
            <Link href={`/userboard/parameters/${id}`}>↩ Retour</Link>
          ) : (
            ''
          )}
        </div>
      </div>
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
      type="submit"
      disabled={pending}
    >
      {pending ? 'Securing...' : 'Secure'}
    </button>
  );
}
