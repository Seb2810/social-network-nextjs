import Link from 'next/link';
//import { lusitana } from './../ui/fonts';
//import { PostAuthors } from '@/src/app/datas/definitions';
import Image from 'next/image';
//import stripHtmlAndTruncate from '../components/turncatehtml';
//import Image from 'next/image'
//import HandThumbUpIcon from '@heroicons/react/24/outline/HandThumbUpIcon';
//import { $Enums } from '@prisma/client';
import SafeHtml from '@/src/app/components/SafeHtml';
import { $Enums } from '@prisma/client';
import { CheckBadgeIcon } from '@heroicons/react/24/outline';
import { formatDate } from '../components/FormatDate';

type Author = {
  id: number;
  role: $Enums.Role;
  image: Uint8Array | null;
  name: string | null;
  createdAt: Date;
  email: string;
  password: string | null;
  deletedAt: Date | null;
  isActive: boolean;
  verified: boolean;
};

type PostAuthors = {
  id: number;
  title: string;
  content: string | null;
  published: boolean;
  createdAt: Date | null;
  authorId: number;
  groupId: number | null;
  commentsEnabled: boolean;
  author: Author;
};

function truncateHtml(html: string, maxLength: number) {
  if (!html) return '';
  const text = html.replace(/<[^>]*>/g, '');

  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
}

export default async function PostTable({
  articles,
  limit,
  offset,
}: {
  articles: PostAuthors[];
  limit: number;
  offset: number;
}) {
  console.log('articles ', articles);
  console.log(limit, ', offset ', offset);

  return (
    <div className="w-full">
      <div className="flex flex-col p-5 lg:px-48 lg:py-11">
        <div className="w-full lg:w-3/4 mt-6 flow-root">
          <div className="text-blue-500 font-roboto font-bold text-2xl lg:text-4xl mb-2 tracking-tight lg:ml-10">
            Les posts publiés:
          </div>

          {articles?.map((article) => (
            <div
              key={article.id}
              className="mb-2 w-full rounded-md bg-white p-4"
            >
              <div className="flex items-center border-b pb-4">
                {article.published && article.groupId === null && (
                  <div className="mb-2 w-full">
                    <div className="w-full  rounded-lg bg-gray-100 p-5">
                      <div className="flex flex-row">
                        <div className="font-oswald text-2xl mb-2">
                          {article.title}
                        </div>
                        <div className="text-sm text-thin text-blue-500 ml-3 mt-2">
                          {' '}
                          {formatDate(article.createdAt)}{' '}
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        {article?.author?.image ? (
                          <>
                            <Image
                              src={`/api/avatar/${article.authorId}`}
                              alt="avatar"
                              width={40}
                              height={40}
                              className="h-10 w-10 rounded-full object-cover"
                            />
                            <Link
                              href={`/user-info/${article?.author?.id}`}
                              className="text-blue-600 font-roboto hover:underline"
                            >
                              {article.author?.name ?? 'Auteur inconnu'}
                            </Link>

                            {article?.author?.verified && (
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
                              href={`/user-info/${article?.author?.id}`}
                              className="text-blue-600 font-roboto hover:underline"
                            >
                              {article.author?.name ?? 'Auteur inconnu'}
                            </Link>

                            {article?.author?.verified && (
                              <span className="text-white text-lg ml-1">
                                <CheckBadgeIcon className="h-7 w-7 text-blue-500" />
                              </span>
                            )}
                          </>
                        )}
                      </div>

                      <div className="my-3 font-roboto">
                        <SafeHtml html={truncateHtml(article.content, 225)} />
                      </div>

                      <div className="text-white w-32 tracking-tight bg-blue-500 box-border border border-transparent hover:bg-blue-600 focus:ring-4 focus:ring-blue-300 shadow-xs leading-5 rounded-base text-md px-4 py-2.5 focus:outline-none">
                        <Link
                          href={`/onepost/${article.id}`}
                          title="Voir l'article complet"
                        >
                          Read more...
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
