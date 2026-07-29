/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
/* eslint-disable @typescript-eslint/no-unused-vars */
import Image from 'next/image';
import { PostWithRelations } from '@/src/app/datas/definitions';
import Link from 'next/link';
import {
  ChatBubbleLeftIcon,
  ShareIcon,
  HandThumbUpIcon,
  HandThumbDownIcon,
} from '@heroicons/react/24/outline';

import React, { useRef, useState } from 'react';
import { CommentToPost } from '@/src/app/datas/definitions';
import { Session } from 'next-auth';
import { useRouter } from 'next/navigation';
import SafeHtml from '@/src/app/components/SafeHtml';
import stripHtmlAndTruncate from '@/src/app/components/turncatehtml';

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
  comments: CommentToPost[];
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

  const formRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex flex-row min-h-screen justify-center items-center w-full mt-4 mb-4">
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
                <p className="flex flex-col items-center text-center mb-8 font-bold tracking-tight text-gray-900 text-2xl lg:text-4xl">
                  {customer.title}
                </p>
                <div className="rounded-md bg-blue-400 flex flex-row w-fit py-0.5 px-2.5 border border-transparent text-md text-white transition-all shadow-sm">
                  <span className="font-light">
                    Author :{customer?.author?.name}{' '}
                  </span>{' '}
                  &nbsp; &nbsp;
                  <span className="font-light">
                    <Link
                      href={`/conversation/${myUserId}/${customer?.author?.id}/`}
                    >
                      {' '}
                      &#128386;
                    </Link>
                  </span>
                </div>

                {!activity && (
                  <div className="bg-red-200 text-white-800 p-2 rounded-md">
                    This user is not active.
                  </div>
                )}

                <div className="bg-white-300 w-full h-auto flex items-center justify-center">
                  <div className="shadow-inner prose max-w-none shadow-gray-500/80 p-2 w-full min-h-52  rounded bg-white">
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
          <h1 className="mb-4 text-xl mt-8 md:text-2xl font-bold tracking-tight">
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
                  <h2 className=" mb-1 mt-5 tracking-tight text-gray-600 text-md md:text-xl">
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
                      Author : {comment.commentor}{' '}
                    </span>
                  </div>
                  <div className="pl-3  pt-2  pb-2 w-auto h-auto">
                    <span>
                      {' '}
                      <Link
                        href={`/admin/admin-comments/${comment.id}/${comment.postId}`}
                      >
                        {' '}
                        <ChatBubbleLeftIcon className="w-5 h-5 inline-block " />
                        {comment.count}{' '}
                      </Link>{' '}
                      &nbsp;
                      <ShareIcon className="w-5 h-5 inline-block " /> &nbsp;
                      <HandThumbUpIcon
                        className="w-5 h-5 inline-block cursor-pointer"
                        color="green"
                      />
                      {comment.like} &nbsp;
                      <HandThumbDownIcon
                        className="w-5 h-5 inline-block cursor-pointer"
                        color="red"
                      />{' '}
                      {comment.likless}
                    </span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
