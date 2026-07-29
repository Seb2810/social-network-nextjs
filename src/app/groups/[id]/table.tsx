import Image from 'next/image';

//import SafeHtml from "@/src/app/admin/detail/helper";
import SafeHtml from '@/src/app//components/SafeHtml';
import { auth } from '@/auth';
//import JoinGroupButton from "@/src/app/components/joinButton";

import { fetchPostLikeByGroup } from '@/src/app/datas/data';
import Link from 'next/dist/client/link';
import stripHtmlAndTruncate from '../../components/turncatehtml';
import { formatDate } from '../../components/FormatDate';
import { CheckBadgeIcon } from '@heroicons/react/24/outline';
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
                  <div className="flex items-center justify-center  border-b pb-4">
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

                  <div className="text-2xl lg:text-6xl font-oswald  font-semibold text-black">
                    <SafeHtml html={group.name} />
                  </div>

                  <p className="mt-1 text-sm text-blue-500">
                    {group.members.length} membres
                  </p>
                </div>
              </div>

              {/* DESCRIPTION */}
              <div className="mb-6 mx-auto text-md lg:text-lg rounded-lg bg-gray-50 font-roboto p-4 text-gray-700 lg:w-2/3">
                <SafeHtml html={group.description} />
              </div>
              {/*ADD  POSTS */}
              <div className="mb-6 rounded-lg bg-gray-50 p-4 text-gray-700">
                <Link
                  href={`/userboard/addartcles?groupId=${group.id}`}
                  className="flex items-center gap-2 text-gray-900"
                >
                  <h4 className="ml-5 mt-4 box-border m-0 font-oswald text-gray-600 text-md font-semibold leading-tight tracking-tight  border-solid sm:text-md md:text-md">
                    ➕ AJOUER UN POST
                  </h4>
                </Link>
              </div>

              {/* POSTS LISTS */}
              <div className="mb-6 rounded-lg bg-gray-50 p-4 text-gray-700">
                {group.posts?.map((post) => (
                  <div
                    key={post.id}
                    className="mb-4 rounded-lg bg-white p-4 shadow"
                  >
                    <div className="flex flex-row">
                      <div className="text-2xl lg:text-4xl font-oswald font-semibold text-gray-800">
                        <Link href={`/onepost/${post.id}`}>
                          <SafeHtml html={post.title} />{' '}
                        </Link>
                      </div>
                      <div className="text-sm text-thin text-blue-500 mt-2 lg:mt-3 ml-3">
                        {' '}
                        {formatDate(post.createdAt)}{' '}
                      </div>
                    </div>
                    <div className="mt-2 mb-2 font-roboto text-md lg:text-lg  text-gray-800">
                      <SafeHtml
                        html={stripHtmlAndTruncate(post.content || '', 105)}
                      />
                    </div>
                    <div className="flex flex-row mt-2">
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
                            href={`/user-info/${post?.author?.id}`}
                            className="mt-1 ml-2 text-blue-600 hover:underline"
                          >
                            {post?.author?.name ?? 'Auteur inconnu'}
                          </Link>
                          {post?.author?.verified && (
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
                            href={`/user-info/${post?.author?.id}`}
                            className="mt-1 ml-2 text-blue-600 hover:underline"
                          >
                            {post?.author?.name ?? 'Auteur inconnu'}
                          </Link>
                          {post?.author?.verified && (
                            <span className="text-white text-lg ml-1">
                              <CheckBadgeIcon className="h-7 w-7 text-blue-500" />
                            </span>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* MEMBERS */}
              <div>
                <h3 className="mb-4 text-lg lg:ml-10 font-semibold text-gray-800">
                  Membres
                </h3>

                <div className="space-y-3">
                  {group.members.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center ml-4 rounded-lg border border-gray-200 p-3"
                    >
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        {member?.user?.image ? (
                          <>
                            <Image
                              src={`/api/avatar/${member.user.id}`}
                              alt="avatar"
                              width={40}
                              height={40}
                              className="h-10 w-10 rounded-full object-cover"
                            />
                            <Link
                              href={`/user-info/${member?.user?.id}`}
                              className="text-blue-600 hover:underline"
                            >
                              {member?.user?.name ?? 'Auteur inconnu'}
                            </Link>
                            {member?.user?.verified && (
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
                              href={`/user-info/${member?.user?.id}`}
                              className="text-blue-600 hover:underline"
                            >
                              {member.user?.name ?? 'Auteur inconnu'}
                            </Link>
                            {member?.user?.verified && (
                              <span className="text-white text-lg ml-1">
                                <CheckBadgeIcon className="h-7 w-7 text-blue-500" />
                              </span>
                            )}
                          </>
                        )}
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
