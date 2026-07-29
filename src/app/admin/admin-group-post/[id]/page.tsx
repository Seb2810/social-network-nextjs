import {
  fetchPostById,
  fetchLikes,
  fetchLikeLess,
  fetchCommentLikeById,
  fetchCustomerByName,
  fetchGroupByGroupId,
} from '@/src/app/datas/data';
import { Metadata } from 'next';
import PostTable from './table';
import { auth } from '@/auth';
import BackButton from '@/src/app/components/BackButton';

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
  const userRole = session?.user?.role;
  console.log('User Role:', userRole);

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
    // PAS MEMBRE
    if (userRole !== 'ADMIN') {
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

  const like = await fetchLikes(parseInt(id));

  const mylike = like?.likecount;

  const likelessOne = await fetchLikeLess(parseInt(id));

  const mylikeless = likelessOne?.likeless;

  return (
    <div className="w-full">
      <div className="text-gray-400 text-md lg:ml-16">
        <BackButton /> /Admin Group Post
      </div>
      <div className="font-bold text-2xl mt-4 mb-2 tracking-tight  lg:ml-16 text-xl md:text-2xl">
        ⚙️ ADMIN GROUP POST
      </div>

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
