import { $Enums } from '@prisma/client';
import Link from 'next/link';
import SafeHtml from '@/src/app/components/SafeHtml';
import { CheckBadgeIcon, HandThumbUpIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import { formatDate } from '../components/FormatDate';
import stripHtmlAndTruncate from '../components/turncatehtml';

type Author = {
  id: number;
  role: $Enums.Role;
  name: string | null;
  email: string;
  password: string | null;
  deletedAt: Date | null;
  isActive: boolean;
  image: Uint8Array<ArrayBufferLike>;
  verified: boolean;
};

type LastPost = {
  title: string;
  id: number;
  content: string | null;
  published: boolean;
  authorId: number;
  groupId: number | null;
  commentsEnabled: boolean;
  createdAt: Date;
  author: Author;
};
type Likes = {
  id: number;
  postId: number;
  likecount: number;
};

type MostLikedPost = {
  id: number;
  title: string;
  content: string | null;
  published: boolean;
  authorId: number;
  groupId: number | null;
  commentsEnabled: boolean;
  createdAt: Date;
  author: Author;
  likes: Likes[];
};

type DataProps = {
  lastestPost: LastPost[];
  mostLike: MostLikedPost[];
};

function truncateHtml(html: string, maxLength: number) {
  if (!html) return '';
  const text = html.replace(/<[^>]*>/g, '');

  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
}

export default function HomeData({
  lastestPost = [],
  mostLike = [],
}: DataProps) {
  return (
    <div className="w-full lg:w-3/4 mt-6 flow-root">
      <div className="flex flex-col p-5">
        <div className="p-2 mb-3 ml-5 lg:ml-12">
          <Image
            src="/images/tommyvideo-ai-generated-7747143.jpg"
            width={1500}
            height={400}
            alt="Picture of the author"
          />
        </div>
        <div className="text-black font-roboto font-bold text-2xl lg:text-4xl mb-2 tracking-tight ml-4 lg:ml-16">
          Les 5 derniers posts publiés:
        </div>
        {lastestPost.map((post) => (
          <div key={post.id}>
            {post.groupId === null && post.published && (
              <div className="bg-gray-100 p-5 mb-10 lg:ml-14">
                <div className="flex flex-row">
                  <div className="text-2xl mb-2 font-oswald">{post.title}</div>
                  <div className="font-normal text-blue-500 mt-3 ml-3 text-sm mb-2">
                    {formatDate(post?.createdAt)}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  {post?.author?.image ? (
                    <>
                      <Image
                        src={`/api/avatar/${post.authorId}`}
                        alt="avatar"
                        width={40}
                        height={40}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <Link
                        href={`/user-info/${post.author?.id}`}
                        className="text-blue-600 hover:underline"
                      >
                        {post.author?.name ?? 'Auteur inconnu'}
                      </Link>
                    </>
                  ) : (
                    <>
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-300">
                        <span className="text-xs text-gray-600"></span>
                      </div>
                      <Link
                        href={`/user-info/${post.author?.id}`}
                        className="text-blue-600 hover:underline"
                      >
                        {post.author?.name ?? 'Auteur inconnu'}
                      </Link>
                    </>
                  )}
                </div>

                <div className="my-3">
                  {' '}
                  <SafeHtml html={truncateHtml(post.content, 225)} />{' '}
                </div>

                <div
                  className="text-white w-32 tracking-tight bg-blue-500 box-border border border-transparent
    hover:bg-blue-600 focus:ring-4 focus:ring-blue-300 shadow-xs  leading-5 rounded-base text-md
     px-4 py-2.5 focus:outline-none"
                >
                  <Link
                    href={`/onepost/${post.id}`}
                    title="Voir l'article complet"
                  >
                    Read more...
                  </Link>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Most liked posts section */}
      <div className="mt-6 p-5">
        <h1 className="text-black font-roboto font-bold text-2xl lg:text-4xl mb-2 tracking-tight ml-4 lg:ml-16 ">
          Les posts les plus likés:
        </h1>
        {Array.isArray(mostLike) &&
          mostLike.map((post) => (
            <div key={post.id}>
              {post.groupId === null && post.published && (
                <div className="bg-gray-100 p-5 mb-10 lg:ml-14">
                  <div className="flex flex-row">
                    <div className="text-2xl font-oswald">{post.title}</div>
                    <div className="font-normal text-blue-500 mt-3 ml-3 text-sm mb-2">
                      {formatDate(post?.createdAt)}
                    </div>
                  </div>
                  <div className="text-sm text-gray-600">
                    <HandThumbUpIcon
                      className="w-5 h-5 inline-block ml-2 mb-2 cursor-pointer"
                      color="green"
                    />{' '}
                    {post.likes.reduce((acc, like) => acc + like.likecount, 0)}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    {post?.author?.image ? (
                      <>
                        <Image
                          src={`/api/avatar/${post.authorId}`}
                          alt="avatar"
                          width={40}
                          height={40}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                        <Link
                          href={`/user-info/${post.author?.id}`}
                          className="text-blue-600 hover:underline"
                        >
                          {post.author?.name ?? 'Auteur inconnu'}
                        </Link>
                        {post.author?.verified && (
                          <span className="text-white text-lg ml-1">
                            <CheckBadgeIcon className="h-7 w-7 text-blue-500" />
                          </span>
                        )}
                      </>
                    ) : (
                      <>
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-300">
                          <span className="text-xs text-gray-600"></span>
                        </div>
                        <Link
                          href={`/user-info/${post.author?.id}`}
                          className="text-blue-600 hover:underline"
                        >
                          {post.author?.name ?? 'Auteur inconnu'}
                        </Link>

                        {post.author?.verified && (
                          <span className="text-white text-lg ml-1">
                            <CheckBadgeIcon className="h-7 w-7 text-blue-500" />
                          </span>
                        )}
                      </>
                    )}
                  </div>

                  <div className="my-3">
                    {' '}
                    <SafeHtml
                      html={stripHtmlAndTruncate(post.content, 225)}
                    />{' '}
                  </div>

                  <div
                    className="text-white w-32 tracking-tight bg-blue-500 box-border border border-transparent
    hover:bg-blue-600 focus:ring-4 focus:ring-blue-300 shadow-xs  leading-5 rounded-base text-md
     px-4 py-2.5 focus:outline-none"
                  >
                    <Link
                      href={`/onepost/${post.id}`}
                      title="Voir l'article complet"
                    >
                      Read more...
                    </Link>
                  </div>
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}
