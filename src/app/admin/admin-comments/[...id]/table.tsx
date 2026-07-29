/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
/* eslint-disable @typescript-eslint/no-unused-vars */
//import Image from 'next/image';
import { lusitana } from '@/src/app/ui/fonts';
import { CommentUnique } from '@/src/app/datas/definitions';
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
  onComment,
  onCommentSchema,
  onCommentSchemaInput,
} from '@/src/app/datas/definitions';

import { fetchOnCommentId, fetchCommentOn } from '@/src/app/datas/data';
import { Session } from 'next-auth';
import { useRouter } from 'next/navigation';

type CommentById = Awaited<ReturnType<typeof fetchOnCommentId>>;

type Comment = Awaited<ReturnType<typeof fetchCommentOn>>;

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
  session: string;
  commentsbyId: CommentById;
  comments: Comment;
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

  const formRef = useRef<HTMLDivElement>(null);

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
                      href={`/admin/admin-group-post/${postId}`}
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
                    Author : {customer?.author?.name}{' '}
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
                    />
                    {like} &nbsp;
                    <HandThumbDownIcon
                      className="w-5 h-5 inline-block cursor-pointer"
                      color="red"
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
                      Author : {comment?.author?.name}{' '}
                    </span>
                  </div>
                </div>
              ))}
          </div>
          {/* {isSubmitted && (
  <span className="text-green-600">Thanks for Submitted!</span>
)} */}
        </div>
      </div>
    </div>
  );
}
