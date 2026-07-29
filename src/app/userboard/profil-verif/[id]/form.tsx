'use client';
import React, { useActionState, useState } from 'react';
import { useSession } from 'next-auth/react';
import { questionSchema } from '@/src/app/datas/definitions';
import { QuestionAction } from './action';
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

export default function SaveProfil({ id }: { id: string }) {
  console.log('🚀 ~ file: form.tsx:24 ~ ModifyPassword ~ id:', id);

  const { data: session, status } = useSession();

  const userId = session?.user.id;

  const questionInitialState: QuestionFormState = {
    success: false,
  };

  const [questionState, questionAction] = useActionState(
    QuestionAction,
    questionInitialState,
  );

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [question, setQuestion] = useState<{ question: string }>({
    question: '',
  });

  const [questionErrors, setQuestionErrors] = useState<QuestionErrors>({});

  const validateQuestion = (value: string) => {
    //Expected object, received string => const result = questionSchema.safeParse(value)
    const result = questionSchema.safeParse({
      question: value,
    });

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

  return (
    <div>
      <div className="bg-white max-w-lg mx-auto p-8 md:p-12 my-10 rounded-lg shadow-2xl place-self-center">
        {!questionState?.success && (
          <form action={questionAction} noValidate>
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
              <span className="text-red-600">{questionErrors.question[0]}</span>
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
