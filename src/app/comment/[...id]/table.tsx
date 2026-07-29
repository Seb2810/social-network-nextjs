/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
/* eslint-disable @typescript-eslint/no-unused-vars */
//import Image from 'next/image';
import { lusitana } from '@/src/app/ui/fonts';
import {
  CommentUnique,
  onCommentFormSchema,
  onCommentFormSchemaInput,
} from '@/src/app/datas/definitions';
import { fetchPostById } from '@/src/app/datas/data';
import Link from 'next/link';
import {
  MagnifyingGlassIcon,
  ArrowLeftCircleIcon,
  ChatBubbleLeftIcon,
  ArrowDownRightIcon,
  ShareIcon,
  HandThumbUpIcon,
  HandThumbDownIcon,
} from '@heroicons/react/24/outline';

import {
  Card,
  Checkbox,
  Button,
  Typography,
  Tooltip,
} from '@material-tailwind/react';
//import { Chip } from "@material-tailwind/react";

import { useForm, Form, Controller } from 'react-hook-form';
import React, {
  JSX,
  startTransition,
  useActionState,
  useEffect,
  useRef,
  useState,
} from 'react';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  onCommentSchema,
  onCommentSchemaInput,
} from '@/src/app/datas/definitions';

import { addComment } from './Comment';
import { z } from 'zod';
import { addLike, addLikeLess } from './Likes';
import { useFormStatus } from 'react-dom';
import { Session } from 'next-auth';
import { useRouter } from 'next/navigation';
import { $Enums } from '@prisma/client';

type commentData = {
  author: {
    name: string;
    id: number;
    email: string;
    password: string;
    image: Uint8Array<ArrayBufferLike>;
    role: $Enums.Role;
    deletedAt: Date | null;
    isActive: boolean;
  };
  likecomments: {
    id: number;
    commentId: number;
    likecount: number;
  }[];
  Likelesscomment: {
    id: number;
    commentId: number;
    likeless: number;
  }[];

  id: number;
  title: string;
  content: string;
  published: Date;
  createdAt: Date | null;
  authorId: number;
  postId: number;
};

type onComment =
  | {
      author: {
        name: string;
        id: number;
        email: string;
        password: string;
        image: Uint8Array<ArrayBufferLike>;
        role: $Enums.Role;
        deletedAt: Date | null;
        isActive: boolean;
      };
      id: number;
      title: string;
      content: string;
      published: Date;
      createdAt: Date | null;
      authorId: number;
      commentId: number;
    }[]
  | null;

export default function PostTable({
  session,
  commentsbyId,
  comments,
  id,
  postId,
  like,
  likeless,
  posttitre,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  session: string;
  commentsbyId: commentData;
  comments: onComment;
  id: string;
  postId: number;
  like: any;
  likeless: any;
  posttitre: any;
}) {
  console.log('customers from dashboard ', commentsbyId?.content);

  console.log('customers from session ==> ', session);
  console.log('customers from id ==> ', id);

  console.log('customers from comments ==> ', comments);

  const router = useRouter();
  // Force refresh the page

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [serverMessage, setServerMessage] = useState<string | boolean>(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleClick() {
    console.log('increment like count');
    // const likeby= session
    const postIs = parseInt(id);

    console.log('increment like count --postId ', postIs);

    await addLike(postIs);

    router.refresh();
  }

  async function handleLikeClick() {
    console.log('increment likeless count');
    // const likeby= session
    const postIt = parseInt(id);

    console.log('increment like count --postId ', postIt);

    await addLikeLess(postIt);

    router.refresh();
  }

  const formRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors },
    control,
  } = useForm<onCommentFormSchemaInput>({
    resolver: zodResolver(onCommentFormSchema),

    mode: 'all',
  });

  const onSubmit = async (data: any) => {
    console.log('data submitted--------- ');

    const payload = {
      ...data,
      commentId: String(id),
      postId: String(postId),
    };

    // const   jsonArray = {title: data.title, content: data.content, id: id, commentId : String(id) , postId : String(postId) }
    setIsLoading(true);

    const response = await addComment(payload);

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
          setError(field as keyof onCommentFormSchemaInput, {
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

  /*
useEffect(() => {
  if (isSubmitted) {
    const timer = setTimeout(() => {
      setIsSubmitted(false);
    }, 30000);

    return () => clearTimeout(timer);
  }
}, [isSubmitted]);

     */

  return (
    <div className="flex flex-row min-h-screen justify-center items-center w-full border border-black border-solid ">
      <div
        className="w-3/4 flex flex-col mt-4 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 p-3"
        ref={formRef}
      >
        <div className="text-gray-900">
          {commentsbyId &&
            [commentsbyId].map((customer) => (
              <div key={customer.id} className="group">
                <div className="flex items-start ">
                  <div> Post : </div>
                  <div>
                    <Link
                      href={`/onepost/${postId}`}
                      className="flex replace font-medium  no-underline hover:underline hover:text-blue-500"
                    >
                      {' '}
                      <ArrowLeftCircleIcon className="pointer-events-none h-[20px] w-[20px]  text-gray-500 peer-focus:text-gray-900 " />
                      {posttitre}
                    </Link>
                  </div>
                </div>
                Comment:
                <h1
                  className={`${lusitana.className} mb-8 text-xl font-bold md:text-2xl`}
                >
                  &nbsp; &nbsp; {customer.title}
                </h1>
                <div className="rounded-md bg-blue-400 flex flex-row w-fit py-0.5 px-2.5 border border-transparent text-sm text-white transition-all shadow-sm">
                  <span className="font-light">
                    Author : {customer.author?.name ?? 'Anonymous'}{' '}
                  </span>
                </div>
                <div className="bg-white-300 w-full h-auto flex items-center justify-center">
                  <div className="shadow-inner shadow-gray-500/80 p-2 w-full min-h-52  rounded bg-white">
                    {customer.content}
                  </div>
                </div>
                <div className="pl-3  pt-2  pb-2 w-auto h-auto">
                  <span>
                    <ShareIcon className="w-5 h-5 inline-block " /> &nbsp;
                    <HandThumbUpIcon
                      className="w-5 h-5 inline-block cursor-pointer"
                      color="green"
                      onClick={handleClick}
                    />
                    {like} &nbsp;
                    <HandThumbDownIcon
                      className="w-5 h-5 inline-block cursor-pointer"
                      color="red"
                      onClick={handleLikeClick}
                    />
                    {likeless}
                  </span>
                </div>
              </div>
            ))}

          {/* comment DATA HERE */}
          <h1 className={`${lusitana.className} mb-4 text-xl mt-8 md:text-2xl`}>
            {' '}
            Answers :{' '}
          </h1>

          <div className="bg-white-300 w-full h-auto flex flex-col  mb-7">
            {comments &&
              comments.map((comment, i) => (
                <div key={i}>
                  <h2
                    className={`${lusitana.className} mb-1  mt-5 text-xl md:text-2xl`}
                  >
                    {' '}
                    {comment.title}{' '}
                  </h2>

                  <div className="bg-white-300 w-full h-auto flex items-center justify-center">
                    <div className="shadow-inner shadow-gray-500/80 p-2 w-full h-fit  rounded bg-white">
                      {comment?.content}
                    </div>
                  </div>

                  <div className="rounded-md bg-blue-400 flex flex-row w-fit py-0.5 px-2.5 border border-transparent text-sm text-white transition-all shadow-sm">
                    <span className="font-light">
                      Author : {comment.author?.name ?? 'Anonymous'}{' '}
                    </span>
                  </div>
                </div>
              ))}
          </div>
          {/* {isSubmitted && (
  <span className="text-green-600">Thanks for Submitted!</span>
)} */}

          <div className="bg-transparent shadow-none rounded-xl">
            <h2 className="text-2xl font-bold text-gray-800">Comment</h2>
            <p className="mt-1 font-normal text-gray-600">
              Comment post here :
            </p>
            <form
              onSubmit={handleSubmit(onSubmit, (errors) => {
                console.log('ERREURS FORMULAIRE', errors);
              })}
            >
              <div className="mb-1 flex flex-col gap-6">
                <h2 className="text-lg font-bold text-gray-800">Your title</h2>

                <input
                  className={
                    !errors?.title
                      ? 'border border-gray-300 block w-full rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm invalid:border-pink-500 invalid:text-pink-600 focus:border-sky-500 focus:outline focus:outline-sky-500 focus:invalid:border-pink-500 focus:invalid:outline-pink-500 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none sm:text-sm dark:disabled:border-gray-700 dark:disabled:bg-gray-800/20border-transparent focus:border-transparent focus:ring-2 text-sm rounded-lg !outline-none focus:border-blue-500 block w-full p-2.5 '
                      : ' bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 dark:bg-gray-700 focus:border-red-500 block w-full p-2.5 dark:text-red-500 dark:placeholder-red-500 dark:border-red-500  focus:border-sky-500 focus:outline focus:outline-sky-500 focus:invalid:border-pink-500 focus:invalid:outline-pink-500 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none sm:text-sm dark:disabled:border-gray-700 dark:disabled:bg-gray-800/20border-transparent focus:border-transparent focus:ring-2 text-sm rounded-lg !outline-none focus:border-red-500 block w-full p-2.5'
                  }

                  {...register('title', { required: true })}
                  placeholder="title"
                />
                {errors.title?.message && (
                  <p className="error-message text-red-600">
                    {errors.title?.message}
                  </p>
                )}

                <h2 className="text-lg font-bold text-gray-800">
                  Your Comment
                </h2>
                <textarea
                  className={
                    !errors?.content
                      ? 'border border-gray-300 block w-full rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm invalid:border-pink-500 invalid:text-pink-600 focus:border-sky-500 focus:outline focus:outline-sky-500 focus:invalid:border-pink-500 focus:invalid:outline-pink-500 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none sm:text-sm dark:disabled:border-gray-700 dark:disabled:bg-gray-800/20border-transparent focus:border-transparent focus:ring-2 text-sm rounded-lg !outline-none focus:border-blue-500 block w-full p-2.5 '
                      : ' bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 dark:bg-gray-700 focus:border-red-500 block w-full p-2.5 dark:text-red-500 dark:placeholder-red-500 dark:border-red-50０  focus:border-sky-5００ focus:outline focus:outline-sky-5００ focus:invalid:border-pink-5００ focus:invalid:outline-pink-5００ disabled:border-gray-2００ disabled:bg-gray-5００ disabled:text-gray-5００ disabled:shadow-none sm:text-sm dark:disabled:border-gray-7００ dark:disabled:bg-gray-8００/2０ border-transparent focus:border-transparent focus:ring-2 text-sm rounded-lg !outline-none focus:border-red-5００ block w-full p-2.5'
                  }

                  {...register('content', { required: true })}
                  placeholder="content"
                ></textarea>

                {errors.content?.message && (
                  <p className="error-message text-red-600">
                    {errors.content?.message}
                  </p>
                )}
              </div>

              {/*<p>ischeck from child : {checkstate}</p>*/}

              {/*  <button  color="blue"      type ="submit" className="mt-6 text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none dark:focus:ring-blue-800" >
            sign up
          </button>*/}
              <SubmitButton />
            </form>
          </div>

          <Link
            href="/articles"
            className="h-screen flex items-center justify-center replace font-medium  no-underline hover:underline hover:text-blue-500"
          >
            {' '}
            <ArrowLeftCircleIcon className="pointer-events-none h-[20px] w-[20px]  text-gray-500 peer-focus:text-gray-900 " />
            Back to Post page
          </Link>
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
      {pending ? 'Sending...' : 'Send message'}
    </button>
  );
}
