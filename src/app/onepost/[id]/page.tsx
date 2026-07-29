/* eslint-disable @typescript-eslint/no-unused-vars */
//import { ChatBubbleLeftIcon , ShareIcon } from "@heroicons/react/24/outline";
import {
  fetchPostById,
  fetchCommentById,
  fetchLikes,
  fetchLikeLess,
  fetchCommentLikeById,
  fetchCustomerByName,
  fetchGroupByGroupId,
} from '@/src/app/datas/data';
import { Metadata } from 'next';
import PostTable from './table';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
//import { User } from '@/src/app/api/definitions';

export const metadata: Metadata = {
  title: 'Edit Customer',
};

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const id = (await params).id;

  console.log('❣️Post ID:', id);

  const session = await auth();

  if (!session) {
    return {
      message: 'Unauthorized group access',
    };
  }

  //const id = (await params).id;

  const uniquepost = await fetchPostById(Number(id));

  console.log('☀️ Fetched Post:', uniquepost);

  if (!uniquepost) {
    return <div className="p-8 text-red-600">Post not found</div>;
  }

  // SESSION
  // const session = await auth();

  // POST GROUPE ?
  if (uniquepost.groupId) {
    // NON CONNECTÉ
    if (!session) {
      return <div className="p-8 text-red-600">Unauthorized group access</div>;
    }

    // VÉRIFIE MEMBRE
    const isMember = await prisma.groupMember.findFirst({
      where: {
        userId: Number(session.user.id),
        groupId: uniquepost.groupId,
      },
    });

    // PAS MEMBRE
    if (!isMember) {
      return (
        <div className="p-8 text-red-600">
          You are not a member of this group
        </div>
      );
    }
  }

  // DONNÉES POST
  const authorInfo = await fetchCustomerByName(uniquepost.author?.email || '');

  const groupInfoArray = await fetchGroupByGroupId(uniquepost.groupId);
  const groupInfo = groupInfoArray?.[0];

  const activity = authorInfo.isActive;

  const comments = await fetchCommentLikeById(parseInt(id));

  console.log('❗ comments array ===> ', comments);

  const like = await fetchLikes(parseInt(id));

  const mylike = like?.likecount;

  console.log('🤑mylike ', mylike);

  const likelessOne = await fetchLikeLess(parseInt(id));

  const mylikeless = likelessOne?.likeless;

  return (
    <div>
      <PostTable
        uniquepost={uniquepost}
        session={session}
        id={id}
        like={mylike}
        likeless={mylikeless}
        comments={comments}
        activity={activity}
        groupId={uniquepost.groupId}
        groupInfo={groupInfo}
      />
    </div>
  );
}
