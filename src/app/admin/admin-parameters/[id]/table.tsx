'use client';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { auth } from '@/auth';
import Link from 'next/dist/client/link';
//import { redirect } from "next/navigation";
import { Session } from 'next-auth';

import { useFormStatus } from 'react-dom';
import { useEffect, useRef, useState } from 'react';

import {
  siteTitleSchema,
  OnsiteTitleSchemaInput,
} from '@/src/app/datas/definitions';
import { zodResolver } from '@hookform/resolvers/zod';
//import router from "next/router";
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import { AddTitle } from './formData';

export default function InsertTitle({ session }: { session: Session }) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [serverMessage, setServerMessage] = useState<string>('');
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const myUserId = session?.user?.id;
  console.log('myUserId from insertTitle', myUserId);

  const userRole = session?.user?.role;
  console.log('userRole from insertTitle', userRole);

  const formRef = useRef<HTMLDivElement>(null);

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
  } = useForm<z.output<typeof siteTitleSchema>>({
    resolver: zodResolver(siteTitleSchema),
    mode: 'all',
  });

  const onSubmit = async (data: OnsiteTitleSchemaInput) => {
    console.log(data);
    setIsLoading(true);
    const response = await AddTitle(data);
    setIsLoading(false);
    if (response.success) {
      setIsSubmitted(true);
      setServerMessage(response.message);
      reset();
      return;
    }

    // erreurs serveur
    // erreurs serveur
    if (response.errors) {
      Object.entries(response.errors).forEach(([field, messages]) => {
        if (messages?.[0]) {
          setError(field as keyof OnsiteTitleSchemaInput, {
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

  useEffect(() => {
    if (isSubmitted) {
      reset();
      router.refresh();
      window.scrollTo({
        top: formRef.current?.offsetTop || 0,
        behavior: 'smooth',
      });
    }
  }, [reset, isSubmitted, router]);

  console.log('Session utilisateur :', userRole);
  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  if (userRole !== 'ADMIN') {
    return (
      <div className="w-full">
        <h1 className="font-bold text-2xl mb-2 tracking-tight lg:ml-10 text-xl md:text-2xl">
          ACCESS DENIED
        </h1>
        <div className="mt-6 flow-root">
          <h1 className="font-bold text-2xl mb-2 tracking-tight lg:ml-10 text-xl md:text-2xl">
            <Link href={`/actform`}>➡️Go to login</Link>
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-transparent shadow-none rounded-xl ">
      <p className="text-gray-600 mt-1 mb-4 lg:ml-16 tracking-tight">
        Entrez/ Modifiez le titre du site ici :
      </p>
      <form onSubmit={handleSubmit(onSubmit)} className="w-2/4 lg:ml-16">
        <div className="mb-1 flex flex-col gap-6">
          <h3 className="text-lg font-medium text-gray-800">Your title</h3>

          <input
            className={
              !errors?.title
                ? 'border border-gray-300 block w-full rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm invalid:border-pink-500 invalid:text-pink-600 focus:border-sky-500 focus:outline focus:outline-sky-500 focus:invalid:border-pink-500 focus:invalid:outline-pink-500 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none sm:text-sm dark:disabled:border-gray-700 dark:disabled:bg-gray-800/20border-transparent focus:border-transparent focus:ring-2 text-sm rounded-lg !outline-none focus:border-blue-500 block w-full p-2.5 '
                : ' bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 dark:bg-gray-700 focus:border-red-500 block w-full p-2.5 dark:text-red-50₀ dark:placeholder-red-5₀₀ dark:border-red-5₀₀  focus:border-sky-5₀₀ focus:outline focus:outline-sky-5₀₀ focus:invalid:border-pink-5₀₀ focus:invalid:outline-pink-5₀₀ disabled:border-gray-2₀₀ disabled:bg-gray-5₀₀ disabled:text-gray-5₀₀ disabled:shadow-none sm:text-sm dark:disabled:border-gray-7₀₀ dark:disabled:bg-gray-8₀₀/2₀₀border-transparent focus:border-transparent focus:ring-2 text-sm rounded-lg !outline-none focus:border-red-5₀₀ block w-full p-2.5'
            }
            name="title"
            {...register('title', { required: true })}
            placeholder="title"
          />
          {errors.title?.message && (
            <p className="error-message text-red-600">
              {errors.title?.message}
            </p>
          )}
        </div>
        <div className="flex justify-end mt-4">
          <SubmitButton />
        </div>
      </form>

      {serverMessage && (
        <p className="server-message mt-4 mb-4 text-md lg:ml-16 text-blue-600">
          {serverMessage}
        </p>
      )}
    </div>
  );
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      className="bg-blue-500  items-right hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
      type="submit"
      disabled={pending}
    >
      {pending ? 'Sending...' : 'Send'}
    </button>
  );
}
