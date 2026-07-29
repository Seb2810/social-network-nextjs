/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
'use client';
import { useForm, Form, Controller } from 'react-hook-form';
import React, { JSX, useActionState, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import { sendData } from './Addpost';

import Link from 'next/link';
import {
  IArticleInput,
  FormArticleSchema,
  Category,
} from '../../datas/definitions';
import { useFormState, useFormStatus } from 'react-dom';
import TiptapField from '../../components/TiptapEditor';
import TinyEditorField from '../../components/TinyEditorField';
import BackButton from '../../components/BackButton';
import stripHtmlAndTruncate from '../../components/turncatehtml';
import SafeHtml from '../../components/SafeHtml';
import { $Enums } from '@prisma/client';

type Group = {
  name: string;
  id: number;
  image: Uint8Array | null;
  createdAt: Date;
  description: string | null;
  active: boolean;
  accessCode: string;
  ownerId: number;
  owner: Owner;
};

type Owner = {
  name: string;
  id: number;
  email: string;
};

export const AddArticleForm = ({
  categories,
  session,
  groupId,
  groups,
}: {
  categories: Category[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  session: any;
  groupId?: string | null;
  groups: Group;
}): JSX.Element => {
  const {
    register,
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors },
  } = useForm<IArticleInput>({
    resolver: zodResolver(FormArticleSchema),
    mode: 'all',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [serverMessage, setServerMessage] = useState<string | boolean>(false);
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async (data: IArticleInput) => {
    console.log(data);
    setIsLoading(true);

    //const response = await sendData(data);
    const response = await sendData({
      ...data,
      groupId,
    });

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
          setError(field as keyof IArticleInput, {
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

  console.log('=====>session from formpost : ', session);
  //console.log('=====>categories  from formpost : ' , categories)

  if (!session) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-6">
        <h2 className="text-xl font-bold text-red-700">
          You must be logged in to add an article.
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
        {groups && (
          <div className="mb-4 w-full rounded-md bg-white p-4 shadow-sm">
            <div className="flex flex-col items-start gap-3 lg:items-center">
              <div className="flex items-center justify-center">
                {groups.image ? (
                  <Image
                    src={`/api/group-image/${String(groups.id)}`}
                    alt="Group Image"
                    width={220}
                    height={220}
                    className="rounded-full object-cover"
                  />
                ) : (
                  <div className="text-white text-center bg-green-500 w-40 rounded-full px-4 py-2.5">
                    No image
                  </div>
                )}
              </div>

              <div className="text-4xl font-bold text-blue-800 tracking-tight">
                <SafeHtml html={stripHtmlAndTruncate(groups.name, 105)} />
              </div>
            </div>
          </div>
        )}

        <p className="mt-1 font-normal text-gray-600 tracking-tight">
          Nice to meet you! Enter your Article details below.
        </p>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-8 mb-2 w-80 max-w-screen-lg sm:w-96"
        >
          <div className="mb-1 flex flex-col gap-6">
            <h2 className="text-lg font-bold text-gray-800">Your title</h2>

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

            <h2 className="text-lg font-bold text-gray-800">Your content</h2>

            <Controller
              name="content"
              control={control}
              defaultValue=""
              render={({ field }) => (
                <TinyEditorField
                  value={field.value}
                  onChange={field.onChange}
                  error={!!errors.content}
                />
              )}
            />

            {errors.content && (
              <span className="error-message text-red-600">
                {errors.content.message}
              </span>
            )}

            {errors.content && (
              <span className="error-message text-red-600">
                {errors.content.message}
              </span>
            )}

            <h2 className="text-lg font-bold text-gray-800">Category</h2>
            <Controller
              render={({ field }) => (
                <select {...field}>
                  <option disabled>Select your Category</option>
                  {categories.map((categorie) => (
                    <option key={categorie.id} value={categorie.id}>
                      {categorie.name}
                    </option>
                  ))}
                </select>
              )}
              name="category"
              control={control}
            />
            {errors.category && (
              <span className="error-message text-red-600">
                {errors.category.message}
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
export default AddArticleForm;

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
