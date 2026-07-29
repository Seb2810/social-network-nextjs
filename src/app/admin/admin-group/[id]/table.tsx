import Image from 'next/image';

//import SafeHtml from "@/src/app/admin/detail/helper";
import SafeHtml from '@/src/app//components/SafeHtml';
import { auth } from '@/auth';
//import JoinGroupButton from "@/src/app/components/joinButton";

import { fetchPostLikeByGroup } from '@/src/app/datas/data';
import Link from 'next/dist/client/link';
import stripHtmlAndTruncate from '@/src/app//components/turncatehtml';

type Groups = Awaited<ReturnType<typeof fetchPostLikeByGroup>>;

export default async function GroupTableBygroupId({
  groups,
}: {
  groups: Groups;
}) {
  const session = await auth();
  //id session
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const userId = session?.user?.id;

  console.log('Session utilisateur :', userId);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto w-full max-w-7xl rounded-2xl bg-white p-6 shadow-lg">
        <div className="grid gap-6 md:grid-cols-1">
          {groups?.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl bg-white p-6 shadow-lg transition hover:shadow-2xl"
            >
              {/* HEADER */}
              <div className="mb-4 flex flex-col items-center text-center">
                <div>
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

                  <div className="text-2xl font-bold text-indigo-700">
                    <SafeHtml html={group.name} />
                  </div>

                  <p className="mt-1 text-sm text-gray-500">
                    {group.members.length} membres
                  </p>
                </div>
              </div>

              {/* DESCRIPTION */}
              <div className="mb-6 rounded-lg bg-gray-50 p-4 text-gray-700">
                <SafeHtml html={group.description} />
              </div>

              {/* POSTS LISTS */}
              <div className="mb-6 rounded-lg bg-gray-50 p-4 text-gray-700">
                {group.posts?.map((post) => (
                  <div
                    key={post.id}
                    className="mb-4 rounded-lg bg-white p-4 shadow"
                  >
                    <h3 className="text-lg font-bold text-gray-800">
                      <Link href={`/admin/admin-group-post/${post.id}`}>
                        {' '}
                        <SafeHtml html={post.title} />{' '}
                      </Link>
                    </h3>
                    <div className="mt-2 text-sm text-gray-600">
                      <SafeHtml
                        html={stripHtmlAndTruncate(post.content || '', 105)}
                      />
                    </div>

                    {post?.author?.image ? (
                      <Image
                        src={`/api/avatar/${post.authorId}`}
                        alt="avatar"
                        width={40}
                        height={40}
                        className="rounded-full object-cover"
                      />
                    ) : (
                      <div className="relative flex-shrink-0">
                        <div className="w-10 h-10 bg-gray-300 rounded-full" />
                        {/* Online dot */}
                      </div>
                    )}
                    {post.author.name}
                  </div>
                ))}
              </div>

              {/* MEMBERS */}
              <div>
                <h3 className="mb-4 text-lg font-semibold text-gray-800">
                  Membres
                </h3>

                <div className="space-y-3">
                  {group.members.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center gap-3 rounded-lg border border-gray-200 p-3"
                    >
                      <Image
                        src={`/api/avatar/${member.user?.id}`}
                        alt="avatar"
                        width={50}
                        height={50}
                        className="rounded-full"
                      />

                      <div>
                        <p className="font-medium text-gray-800">
                          {member.user?.name}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
