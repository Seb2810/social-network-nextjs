import {
  fetchOnCommentId,
  fetchCommentOn,
  fetchLikesComment,
  fetchLikeLessComment,
  fetchPostById,
} from '@/src/app/datas/data';
import { Metadata } from 'next';
import PostTable from './table';
import { auth } from '@/auth';
//import { User } from '@/src/app/api/definitions';

export const metadata: Metadata = {
  title: 'Edit Customer',
};

export default async function Page({ params }: { params: { id: string[] } }) {
  const session = await auth();
  const userRole = session?.user.role;

  const ids = (await params).id;

  const commentId = ids[0];
  const postId = parseInt(ids[1]);

  console.log('ID PARAMS ', commentId);

  console.log('IDPOST PARAMS ', postId);
  //id.map( (p, i) => console.log('key ' , i , ' val ' ,p)

  const commentData = await fetchOnCommentId(parseInt(commentId));
  const commentsbyId = {
    ...commentData,
    commentId: commentData.id,
    comment: commentData.content,
  };

  console.log(' customer id ', commentsbyId);

  //get comment in rapport with post

  const comments = await fetchCommentOn(parseInt(commentId));

  //console.log(' comments ' , comments)

  //get likes in rapport with post

  const like = await fetchLikesComment(parseInt(commentId));

  const mylike = like?.likecount;

  console.log('-->mylike ', mylike);

  //get likes less in rapport with post

  const likelessOne = await fetchLikeLessComment(parseInt(commentId));

  const mylikeless = likelessOne?.likeless;

  console.log('-->mylikeless ', mylikeless);

  //get post title
  const posts = await fetchPostById(postId);

  console.log('posts ===>', posts.title);
  //console.log('posts ===>' , posts.title)

  const posttitre = posts.title;

  // get session user.name for commentor

  console.log('session Delcookie ', session);
  // const session = await verifySession()

  console.log('session ', session);

  const mysession = session.user.name;

  console.log('mysession ', mysession);

  if (userRole !== 'ADMIN') {
    return (
      <div className="flex flex-row min-h-screen justify-center items-center mt-4 mb-4">
        <h2>You are not authorized to view this page</h2>
      </div>
    );
  }

  return (
    // customer && (
    <div>
      <PostTable
        commentsbyId={commentsbyId}
        session={mysession}
        id={commentId}
        postId={postId}
        comments={comments}
        like={mylike}
        likeless={mylikeless}
        posttitre={posttitre}
      />
    </div>
    // )
  );
}
