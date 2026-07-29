import { $Enums } from '@prisma/client';
import Link from 'next/link';
import SafeHtml from '@/src/app/components/SafeHtml';

type Author = {
  id: number;
  name: string;
  email: string;
  password: string;
  image: Uint8Array<ArrayBufferLike>;
  role: $Enums.Role;
  deletedAt: Date | null;
  isActive: boolean;
};

type LastPost = {
  id: number;
  title: string;
  content: string | null;
  published: boolean;
  authorId: number;
  groupId: number | null;
  commentsEnabled: boolean;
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
  author: Author;
  likes: Likes[];
};

type DataProps = {
  admin: Author;
  lastestPost: LastPost[];
  mostLike: MostLikedPost[];
};

function truncateHtml(html: string, maxLength: number) {
  if (!html) return '';
  const text = html.replace(/<[^>]*>/g, '');

  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Data({
  admin,
  lastestPost = [],
  mostLike = [],
}: DataProps) {
  return (
    <div className="w-full">
      <div className="flex flex-col p-5 lg:px-48 lg:py-11">
        <h1 className="font-bold text-3xl mb-2 tracking-tight lg:ml-10 ">
          ☕Admin Home
        </h1>

        <div className="mt-6 flow-root">
          <h1 className="font-bold text-2xl mb-2 tracking-tight lg:ml-10 text-xl md:text-2xl">
            <Link href={`/admin/users/${admin.id}`}>➡️User List</Link>
          </h1>
        </div>

        <div className="mt-6 flow-root">
          <h1 className="font-bold text-2xl mb-2 tracking-tight lg:ml-10 text-xl md:text-2xl">
            <Link href={`/admin/detail?id=${admin.id}`}>➡️Posts List</Link>
          </h1>
        </div>

        <div className="mt-6 flow-root">
          <h1 className="font-bold text-2xl mb-2 tracking-tight lg:ml-10 text-xl md:text-2xl">
            <Link href={`/admin/admin-allgroups/${String(admin.id)}`}>
              ➡️Groups List
            </Link>
          </h1>
        </div>

        <div className="mt-6 flow-root">
          <h1 className="font-bold text-2xl mb-2 tracking-tight lg:ml-10 text-xl md:text-2xl">
            <Link href={`/admin/admin-parameters/${String(admin.id)}`}>
              ⚙️Parameters
            </Link>
          </h1>
        </div>

        <div className="w-full lg:w-3/4 mt-6 flow-root">
          <h1 className="text-blue-500 font-bold text-2xl mb-2 tracking-tight lg:ml-10 ">
            🖋️ Les 5 derniers posts publiés:
          </h1>
          {lastestPost.map((post) => (
            <div key={post.id}>
              <div className="bg-gray-100 p-5 mb-10">
                <h1 className="font-bold text-2xl mb-2">{post.title}</h1>
                <p className="text-sm text-gray-600">
                  {post.author
                    ? `👤 Auteur : ${post.author.name}`
                    : 'Auteur inconnu'}
                </p>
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
            </div>
          ))}
        </div>
        {/* Most liked posts section */}
        <div className="mt-6 flow-root w-full lg:w-3/4">
          <h1 className="text-blue-500 font-bold text-2xl mb-2 tracking-tight lg:ml-10 ">
            🏆 Les posts les plus likés:
          </h1>
          {Array.isArray(mostLike) &&
            mostLike.map((post) => (
              <div key={post.id}>
                <div className="bg-gray-100 p-5 mb-10">
                  <h1 className="font-bold text-2xl mb-2">{post.title}</h1>
                  <p className="text-sm text-gray-600">
                    ❤️Likes :{' '}
                    {post.likes.reduce((acc, like) => acc + like.likecount, 0)}
                  </p>
                  <p className="text-sm text-gray-600">
                    {post.author
                      ? `👤 Auteur : ${post.author.name}`
                      : 'Auteur inconnu'}
                  </p>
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
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
