import { $Enums } from '@prisma/client';
import Link from 'next/link';
//import SafeHtml from '@/src/app/components/SafeHtml';
//import {CheckBadgeIcon, HandThumbUpIcon} from '@heroicons/react/24/outline';
import Image from 'next/image';
import CheckBadgeIcon from '@heroicons/react/24/outline/CheckBadgeIcon';
import { formatDate } from '../components/FormatDate';
import SafeHtml from '../components/SafeHtml';
import stripHtmlAndTruncate from '../components/turncatehtml';

type UserTop = {
  postCount: number;
  name: string;
  id: number;
  email: string;
  password: string;
  image: Uint8Array<ArrayBufferLike>;
  role: $Enums.Role;
  deletedAt: Date | null;
  createdAt: Date;
  isActive: boolean;
  verified: boolean;
};

type Categories = {
  id: number;
  createdAt: Date | null;
  title: string;
  content: string | null;
  published: boolean;
  authorId: number;
  groupId: number | null;
  commentsEnabled: boolean;

  author: {
    name: string;
    id: number;
    email: string;
    password: string;
    image: Uint8Array<ArrayBufferLike>;
    role: $Enums.Role;
    deletedAt: Date | null;
    createdAt: Date;
    isActive: boolean;
    verified: boolean;
  };

  categories: {
    postId: number;
    categoryId: number;
    assignedAt: Date;
    assignedBy: string;

    category: {
      id: number;
      name: string;
    };
  }[];
};

type DataProps = {
  userTop: UserTop[];
  categories: Categories[];
};

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function truncateHtml(html: string, maxLength: number) {
  if (!html) return '';
  const text = html.replace(/<[^>]*>/g, '');

  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function HomeDataRight({
  userTop = [],
  categories = [],
}: DataProps) {
  return (
    <div className="w-full lg:w-1/3 px-4  mt-6 ">
      <div className="flex flex-col p-5">
        <h1 className="text-black font-roboto font-bold text-2xl lg:text-4xl mb-2 tracking-tight lg:ml-10 ">
          Les auteurs:
        </h1>
        {userTop.map((user) => (
          <div key={user.id}>
            <div className="bg-gray-100 p-5 mb-10">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                {user?.image ? (
                  <>
                    <Image
                      src={`/api/avatar/${user.id}`}
                      alt="avatar"
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <Link
                      href={`/user-info/${user.id}`}
                      className="text-blue-600 font-roboto font-semibold hover:underline"
                    >
                      {user?.name ?? 'Auteur inconnu'}
                    </Link>
                    {user?.verified && (
                      <span className="text-white text-lg ml-1">
                        <CheckBadgeIcon className="h-7 w-7 text-blue-500" />
                      </span>
                    )}
                    <span className="text-green-600 font-small">
                      {' '}
                      Posts: {user.postCount}{' '}
                    </span>
                  </>
                ) : (
                  <>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-300">
                      <span className="text-xs text-gray-600"></span>
                    </div>
                    <Link
                      href={`/user-info/${user.id}`}
                      className="text-blue-600 font-semibold font-roboto  hover:underline"
                    >
                      {user?.name ?? 'Auteur inconnu'}
                    </Link>
                    {user?.verified && (
                      <span className="text-white text-lg ml-1">
                        <CheckBadgeIcon className="h-7 w-7 text-blue-500" />
                      </span>
                    )}
                    <span className="text-green-600 font-small">
                      {' '}
                      Posts: {user.postCount}{' '}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        ))}

        <h1 className="text-black font-roboto font-bold text-2xl lg:text-4xl mb-2 tracking-tight lg:ml-10 ">
          Les categories:
        </h1>
        {categories.map((cat) => (
          <div key={cat.id}>
            <div className="bg-gray-100 p-5 mb-10">
              <div className="text-blue-600 font-semibold text-2xl mb-2 font-roboto">
                {cat.categories.map((item) => item.category.name).join(', ')}
              </div>
              <div className="font-normal text-xl font-oswald">{cat.title}</div>
              <div className="font-normal text-blue-500 text-sm mb-2">
                {formatDate(cat?.createdAt)}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                {cat?.author?.image ? (
                  <>
                    <Image
                      src={`/api/avatar/${cat.author.id}`}
                      alt="avatar"
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <Link
                      href={`/user-info/${cat.author?.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      {cat.author?.name ?? 'Auteur inconnu'}
                    </Link>
                    {cat.author?.verified && (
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
                      href={`/user-info/${cat.author?.id}`}
                      className="text-blue-600 hover:underline"
                    >
                      {cat.author?.name ?? 'Auteur inconnu'}
                    </Link>

                    {cat.author?.verified && (
                      <span className="text-white text-lg ml-1">
                        <CheckBadgeIcon className="h-7 w-7 text-blue-500" />
                      </span>
                    )}
                  </>
                )}
              </div>
              <div className="text-gray-800 font-normal">
                {' '}
                <SafeHtml html={stripHtmlAndTruncate(cat.content, 225)} />{' '}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
