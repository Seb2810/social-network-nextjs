'use client';
import { useForm, Controller } from 'react-hook-form';
import React, { JSX, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import { sendData } from './SendData';

import Link from 'next/link';

import { useFormStatus } from 'react-dom';

import { IGroupInput } from '@/src/app/datas/definitions';
import { FormGroupSchema } from '@/src/app/datas/definitions';
import TinyEditorField from '@/src/app/components/TinyEditorField';

interface ErrorResponse {
  errors?: Record<string, string[]>;
  message?: string;
  success?: string;
}

interface GroupFormProps {
  title?: string;
  description?: string;
  accessCode?: string;
}
/*
type GroupFormProps = {
    title: string;
  description: string;
accessCode   : string;
}*/

export const AddGroupForm = ({
  session,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  session: any;
}): JSX.Element => {
  const {
    register,
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors },
  } = useForm<GroupFormProps>({
    resolver: zodResolver(FormGroupSchema),
    mode: 'all',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [serverMessage, setServerMessage] = useState<string | boolean>(false);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data: IGroupInput) => {
    console.log(data);
    setIsLoading(true);

    //const response = await sendData(data);
    const response = (await sendData(data)) as ErrorResponse;
    setIsLoading(false);

    if (response.success) {
      setIsSubmitted(true);
      setServerMessage(response.success);
      reset();
      return;
    }

    // erreurs serveur
    if (response.errors) {
      Object.entries(response.errors).forEach(([field, messages]) => {
        if (messages?.[0]) {
          setError(field as keyof IGroupInput, {
            type: 'server',
            message: messages[0],
          });
        }
      });
    }

    const responseMessage = (response as { message?: string }).message;
    if (responseMessage) {
      setServerMessage(responseMessage);
    }

    console.log('✨Server response promise:', response);
  };

  if (!session) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6">
        <h2 className="text-xl font-bold text-red-700">
          You must be logged in to add a group.
        </h2>
        <p className="mt-1 font-normal text-red-600">
          Please log in to your account to add an article.
        </p>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="rounded-lg border border-green-200 bg-green-50 p-6 content-center text-center">
        <h2 className="text-xl font-bold text-green-700">{serverMessage}</h2>

        <Link
          href={`/userboard/dashboard/${session?.user?.id}`}
          className="text-green-800 hover:text-green-900"
        >
          Retour
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full ">
      <div className="bg-transparent shadow-none max-w-sm mx-auto rounded-xl">
        <h2 className="text-2xl font-bold text-gray-800">👥 Créer un groupe</h2>

        <p className="mt-1 font-normal text-gray-600 tracking-tight">
          Nice to meet you! Enter your Group details below.
        </p>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96"
        >
          <div className="mb-1 flex flex-col gap-6">
            <h2 className="text-lg font-bold text-gray-800">Title</h2>

            <input
              className={
                !errors.title
                  ? 'border border-gray-300 block w-full rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm invalid:border-pink-500 invalid:text-pink-600 focus:border-sky-500 focus:outline focus:outline-sky-500 focus:invalid:border-pink-500 focus:invalid:outline-pink-500 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none sm:text-sm dark:disabled:border-gray-700 dark:disabled:bg-gray-800/20border-transparent focus:border-transparent focus:ring-2 text-sm rounded-lg !outline-none focus:border-blue-500 block w-full p-2.5 '
                  : ' bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 dark:bg-gray-700 focus:border-red-500 block w-full p-2.5 dark:text-red-500 dark:placeholder-red-500 dark:border-red-500  focus:border-sky-500 focus:outline focus:outline-sky-500 focus:invalid:border-pink-500 focus:invalid:outline-pink-500 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none sm:text-sm dark:disabled:border-gray-700 dark:disabled:bg-gray-800/20border-transparent focus:border-transparent focus:ring-2 text-sm rounded-lg !outline-none focus:border-red-500 block w-full p-2.5'
              }
              {...register('title', { required: true })}
              placeholder="title"
            />
            {errors.title && (
              <span className="error-message text-red-600">
                {errors.title.message}
              </span>
            )}

            <h2 className="text-lg font-bold text-gray-800">
              Your description
            </h2>

            <Controller
              name="description"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <TinyEditorField
                  value={field.value}
                  onChange={field.onChange}
                  error={!!errors.description}
                />
              )}
            />

            {errors.description && (
              <span className="error-message text-red-600">
                {errors.description.message}
              </span>
            )}

            {errors.description && (
              <span className="error-message text-red-600">
                {errors.description.message}
              </span>
            )}

            <h2 className="text-lg font-bold text-gray-800">Access code</h2>

            <input
              className={
                !errors.accessCode
                  ? 'border border-gray-300 block w-full rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm invalid:border-pink-500 invalid:text-pink-600 focus:border-sky-500 focus:outline focus:outline-sky-500 focus:invalid:border-pink-500 focus:invalid:outline-pink-500 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none sm:text-sm dark:disabled:border-gray-700 dark:disabled:bg-gray-800/20border-transparent focus:border-transparent focus:ring-2 text-sm rounded-lg !outline-none focus:border-blue-500 block w-full p-2.5 '
                  : ' bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 dark:bg-gray-700 focus:border-red-500 block w-full p-2.5 dark:text-red-500 dark:placeholder-red-500 dark:border-red-500  focus:border-sky-500 focus:outline focus:outline-sky-500 focus:invalid:border-pink-500 focus:invalid:outline-pink-500 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none sm:text-sm dark:disabled:border-gray-700 dark:disabled:bg-gray-800/20border-transparent focus:border-transparent focus:ring-2 text-sm rounded-lg !outline-none focus:border-red-500 block w-full p-2.5'
              }
              {...register('accessCode', { required: true })}
              placeholder="Access code"
            />
            {errors.accessCode && (
              <span className="error-message text-red-600">
                {errors.accessCode.message}
              </span>
            )}
          </div>

          <SubmitButton />

          {serverMessage && (
            <span className="error-message text-green-600">
              {serverMessage}
            </span>
          )}
        </form>
      </div>
    </div>
  );
};
export default AddGroupForm;

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
      type="submit"
      disabled={pending}
    >
      {pending ? 'Creating...' : 'Create Group'}
    </button>
  );
}
