/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
/* eslint-disable @typescript-eslint/no-unused-vars */
import Image from 'next/image';
import { lusitana } from '@/src/app/ui/fonts';
import {
  onComment,
  PostUnique,
  PostWithRelations,
} from '@/src/app/datas/definitions';
import { Likes } from '@/src/app/datas/definitions';
import { addLike, addLikeLess } from './Likes';
import DOMPurify from 'dompurify';
import Link from 'next/link';
import {
  MagnifyingGlassIcon,
  ArrowLeftCircleIcon,
  ChatBubbleLeftIcon,
  ArrowDownRightIcon,
  ShareIcon,
  HandThumbUpIcon,
  HandThumbDownIcon,
  CheckBadgeIcon,
} from '@heroicons/react/24/outline';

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
  Comment,
  commentSchema,
  commentInput,
  CommentTo,
} from '@/src/app/datas/definitions';
import {
  fetchComment,
  fetchCommentById,
  fetchLikes,
} from '@/src/app/datas/data';
import { addComment } from './Comment';
import { z } from 'zod';

import { useFormStatus } from 'react-dom';
import { Session } from 'next-auth';
import { useRouter } from 'next/navigation';
import SafeHtml from '../../components/SafeHtml';
import stripHtmlAndTruncate from '../../components/turncatehtml';
import { $Enums } from '@prisma/client';
import { addLikeComment, addLikeLessComment } from './CommentLike';
import { formatDate } from '../../components/FormatDate';

type GroupInfo = {
  id: number;
  name: string;
  image: Uint8Array | null;
  description: string | null;
  createdAt: Date;
  active: boolean;
  accessCode: string;
  ownerId: number;
} | null;

type CommentToPost = {
  id: number;
  title: string;
  content: string;
  postId: number;
  authorId: number;
  author: {
    name: string;
    id: number;
    email: string;
    password: string;
    image: Uint8Array<ArrayBufferLike>;
    role: $Enums.Role;
    deletedAt: Date | null;
    isActive: boolean;
    verified: boolean;
  };
  //commentor: string;
  like: number;
  likless: number;
  commentoncomments: {
    id: number;
    createdAt: Date | null;
    title: string;
    content: string;
    published: Date;
    authorId: number;
    commentId: number;
  }[];

  count: number;
}[];

export default function PostTable({
  uniquepost,
  session,
  comments,
  id,
  like,
  likeless,
  activity,
  groupId,
  groupInfo,
}: {
  uniquepost: PostWithRelations;
  session: Session | null;
  comments: CommentToPost;
  id: string;
  like: any;
  likeless: any;
  activity: boolean;
  groupId?: number | undefined;
  groupInfo?: GroupInfo | null;
}) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [serverMessage, setServerMessage] = useState<string | boolean>(false);
  const [isLoading, setIsLoading] = useState(false);

  console.log('customers from dashboard ', uniquepost?.content);

  console.log('customers from session ==> ', session?.user?.id);
  console.log('customers from id ==> ', id);

  console.log('customers from comments ==> ', comments);

  const router = useRouter();

  const myUserId = session?.user?.id;

  console.log(session);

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

  async function handleLikeCommentClick(id: number) {
    console.log('increment likeless count');
    // const likeby= session
    //const commentId = parseInt(id)

    console.log('increment like count --postId ', id);

    await addLikeComment(id);

    router.refresh();
  }

  async function handleLikeLessCommentClick(id: number) {
    console.log('increment likeless count');
    // const likeby= session
    // const commentId = parseInt(id)

    console.log('increment like count --postId ', id);

    await addLikeLessComment(id);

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
  } = useForm<z.output<typeof commentSchema>>({
    resolver: zodResolver(commentSchema),
    mode: 'all',
  });

  const onSubmit = async (data: commentInput) => {
    console.log(data);
    setIsLoading(true);
    const jsonArray = {
      title: data.title,
      content: data.content,
      id: id,
      userId: session?.user?.id,
    };
    const response = await addComment(jsonArray);
    setIsLoading(false);
    if (response.success) {
      setIsSubmitted(true);
      setServerMessage(response.success);
      reset();
      return;
    }

    // erreurs serveur
    // erreurs serveur
    if (response.errors) {
      Object.entries(response.errors).forEach(([field, messages]) => {
        if (messages?.[0]) {
          setError(field as keyof commentInput, {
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

  return (
    <div className="flex flex-row min-h-screen justify-center items-center w-full border border-black border-solid ">
      <div className="w-3/4 flex flex-col mt-4 bg-gray-100 p-3 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 p-3">
        {/*{groupId && (
          <div className="ml-16 mb-4 rounded-lg bg-indigo-100 p-3 text-indigo-800">
            Publication dans le groupe #{groupId}
          </div>
        )}
          */}
        <div className="mb-4 flex flex-col items-center text-center">
          <div className="flex items-center border-b pb-4">
            {groupInfo &&
              [groupInfo].map((group) => (
                <div key={group.id} className="group">
                  <div className="flex items-center border-b pb-4">
                    {group.image ? (
                      <Image
                        src={`/api/group-image/${String(group.id)}`}
                        alt="Group Image"
                        width={300}
                        height={300}
                        className="rounded-full object-cover"
                      />
                    ) : (
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-24 h-24 flex items-center justify-center">
                        No Image
                      </div>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="text-gray-900">
          {uniquepost &&
            [uniquepost].map((customer) => (
              <div key={customer.id} className="group">
                <div className="flex flex-col items-center text-center">
                  <div className=" mb-1 font-oswald font-semibold tracking-tight text-gray-900 text-2xl lg:text-6xl">
                    {' '}
                    {customer.title}
                  </div>
                  <div className="text-md lg:text-lg text-thin text-blue-500  mt-1">
                    {' '}
                    {formatDate(customer.createdAt)}{' '}
                  </div>
                </div>
                <div className="rounded-md mt-6 lg:w-1/3 bg-blue-white flex items-center gap-4 py-0.5 px-2.5 border border-transparent text-md text-blue-500 transition-all shadow-sm">
                  <div className="flex items-center">
                    <div className="flex items-center ml-2">
                      {customer?.author?.image ? (
                        <Image
                          src={`/api/avatar/${customer.authorId}`}
                          alt="avatar"
                          width={30}
                          height={30}
                          className="rounded-full object-cover"
                        />
                      ) : (
                        <div className="relative flex-shrink-0 w-10 h-10">
                          <div className="w-10 h-10 bg-gray-300 rounded-full" />
                          {/* Online dot */}
                          <span className="absolute bottom-0 right-0 block w-2 h-2 rounded-full bg-green-400 ring-1 ring-white" />
                        </div>
                      )}
                    </div>

                    <span className="font-light ml-2">
                      <Link
                        className="text-blue-500"
                        href={`/user-info/${String(customer?.author?.id)}`}
                      >
                        {' '}
                        {customer?.author?.name}{' '}
                      </Link>
                    </span>
                    {customer?.author?.verified && (
                      <span className="text-blue-500 text-lg ml-1">
                        <CheckBadgeIcon className="h-7 w-7 text-white-500" />
                      </span>
                    )}
                    <Link
                      href={`/conversation/${myUserId}/${customer?.author?.id}/`}
                      className="text-2xl text-blue-600 ml-1"
                      aria-label="open conversation"
                    >
                      &#128386;
                    </Link>
                  </div>
                </div>

                {!activity && (
                  <div className="bg-red-200 text-white-800 p-2 rounded-md">
                    This user is not active.
                  </div>
                )}

                <div className="bg-white-300 w-full mt-3 h-auto flex items-center justify-center">
                  <div className="shadow-inner font-roboto prose max-w-none shadow-gray-500/80 p-2 w-full min-h-52 rounded bg-white">
                    <SafeHtml
                      html={stripHtmlAndTruncate(customer.content, 300)}
                    />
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
          <h1 className="mb-4 font-roboto text-xl mt-8 text:xl lg:text-2xl font-bold tracking-tight">
            {' '}
            Réponses:{' '}
          </h1>
          <div
            className="bg-white-300 w-full h-auto flex flex-col  mb-7"
            ref={formRef}
          >
            {comments &&
              comments.map((comment, i) => (
                <div key={i}>
                  <div className=" mb-1 mt-5 font-oswald tracking-tight text-black text-2xl lg:text-4xl">
                    {' '}
                    {comment.title}{' '}
                  </div>
                  <div className="bg-white-300 w-full h-auto flex items-center justify-center">
                    <div className="shadow-inner shadow-gray-500/80 font-roboto p-2 w-full h-fit rounded bg-white">
                      {comment?.content}
                    </div>
                  </div>
                  <div className="rounded-md bg-blue-white  flex flex-row w-fit items-center py-0.5 px-2.5 border border-transparent text-sm text-blue-500 transition-all shadow-sm">
                    <span className="font-light">
                      {comment?.author?.image ? (
                        <Image
                          src={`/api/avatar/${comment.authorId}`}
                          alt="avatar"
                          width={30}
                          height={30}
                          className="rounded-full object-cover"
                        />
                      ) : (
                        <div className="relative flex-shrink-0">
                          <div className="w-8 h-8 bg-gray-300 rounded-full" />

                          {/* Online dot */}
                        </div>
                      )}{' '}
                    </span>

                    <span className="font-light ml-2">
                      <Link
                        className="text-blue-500"
                        href={`/user-info/${String(comment?.author?.id)}`}
                      >
                        {' '}
                        {comment?.author?.name}{' '}
                      </Link>
                    </span>

                    {comment?.author?.verified && (
                      <span className="text-blue-500 text-lg ml-1">
                        <CheckBadgeIcon className="h-6 w-6 text-blue-500" />
                      </span>
                    )}
                    <Link
                      href={`/conversation/${myUserId}/${comment?.author?.id}/`}
                      className="text-xl text-blue-700 ml-1"
                      aria-label="open conversation"
                    >
                      &#128386;
                    </Link>
                  </div>
                  <div className="pl-3  pt-2  pb-2 w-auto h-auto">
                    <span>
                      {' '}
                      <Link href={`/comment/${comment.id}/${comment.postId}`}>
                        {' '}
                        <ChatBubbleLeftIcon className="w-5 h-5 inline-block " />
                        {comment.commentoncomments?.length ?? 0}{' '}
                      </Link>{' '}
                      &nbsp;
                      <ShareIcon className="w-5 h-5 inline-block " /> &nbsp;
                      <HandThumbUpIcon
                        className="w-5 h-5 inline-block cursor-pointer"
                        color="green"
                        onClick={() => handleLikeCommentClick(comment.id)}
                      />
                      {comment.like} &nbsp;
                      <HandThumbDownIcon
                        className="w-5 h-5 inline-block cursor-pointer"
                        color="red"
                        onClick={() => handleLikeLessCommentClick(comment.id)}
                      />{' '}
                      {comment.likless}
                    </span>
                  </div>
                </div>
              ))}
          </div>

          <div className="bg-transparent shadow-none rounded-xl ">
            <h2 className="text-2xl font-oswald text-gray-800 tracking-tight">
              Commentaires
            </h2>
            <p className="text-gray-600 font-roboto mt-1 mb-4">
              Commenter le post ici :
            </p>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="mb-1 flex flex-col gap-6">
                <h3 className="text-lg font-roboto font-medium text-gray-800">
                  Titre:
                </h3>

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

                <h3 className="text-lg font-medium font-roboto text-gray-800">
                  Commentaire:
                </h3>
                <textarea
                  className={
                    !errors?.content
                      ? 'border border-gray-300 block w-full rounded-md border border-gray-300 px-3 py-2 placeholder-gray-400 shadow-sm invalid:border-pink-500 invalid:text-pink-600 focus:border-sky-500 focus:outline focus:outline-sky-500 focus:invalid:border-pink-500 focus:invalid:outline-pink-500 disabled:border-gray-200 disabled:bg-gray-50 disabled:text-gray-500 disabled:shadow-none sm:text-sm dark:disabled:border-gray-700 dark:disabled:bg-gray-800/20border-transparent focus:border-transparent focus:ring-2 text-sm rounded-lg !outline-none focus:border-blue-500 block w-full p-2.5 '
                      : ' bg-red-50 border border-red-500 text-red-900 placeholder-red-700 text-sm rounded-lg focus:ring-red-500 dark:bg-gray-700 focus:border-red-500 block w-full p-2.5 dark:text-red-50₀ dark:placeholder-red-5₀₀ dark:border-red-5₀₀  focus:border-sky-5₀₀ focus:outline focus:outline-sky-5₀₀ focus:invalid:border-pink-5₀₀ focus:invalid:outline-pink-5₀₀ disabled:border-gray-2₀₀ disabled:bg-gray-5₀₀ disabled:text-gray-5₀₀ disabled:shadow-none sm:text-sm dark:disabled:border-gray-7₀₀ dark:disabled:bg-gray-8₀₀/2₀₀border-transparent focus:border-transparent focus:ring-2 text-sm rounded-lg !outline-none focus:border-red-5₀₀ block w-full p-2.5'
                  }
                  name="content"
                  {...register('content', { required: true })}
                  placeholder="content"
                ></textarea>

                {errors.content?.message && (
                  <p className="error-message text-red-600">
                    {errors.content?.message}
                  </p>
                )}
              </div>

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
      className="bg-blue-500 font-roboto hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
      type="submit"
      disabled={pending}
    >
      {pending ? 'Sending...' : 'Send message'}
    </button>
  );
}
