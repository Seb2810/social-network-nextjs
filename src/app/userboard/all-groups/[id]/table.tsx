import Image from 'next/image';
import Link from 'next/link';
//import SafeHtml from "@/src/app/admin/detail/helper";
import SafeHtml from '@/src/app//components/SafeHtml';
import { auth } from '@/auth';
import JoinGroupButton from '@/src/app/components/joinButton';
import { CheckBadgeIcon } from '@heroicons/react/24/outline';
import { fetchAllGroups } from '@/src/app/datas/data';

type Group = Awaited<ReturnType<typeof fetchAllGroups>>;
/*
type Group = {
  name: string;
  id: number;
  description: string;
  createdAt: Date;
  image: Uint8Array<ArrayBufferLike>;
  accessCode: string;
  ownerId: number;
  members: {
    id: number;
    user: {
      id: number;
      name: string;
    } | null;
  }[];
};
*/
export default async function AllGroupTable({ groups }: { groups: Group }) {
  const session = await auth();
  //id session
  const userId = session?.user?.id;

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 text-4xl lg:font-6xl font-oswald font-semibold text-black">
          Tous les Groupes
        </h1>

        <div className="grid gap-6 md:grid-cols-2">
          {groups?.map((group) => (
            <div
              key={group.id}
              className="rounded-2xl bg-white p-6 shadow-lg transition hover:shadow-2xl"
            >
              {/* HEADER */}
              <div className="mb-4 flex justify-center">
                {/* HEADER */}
                <div className="mb-4 flex flex-col items-center text-center">
                  <div className="text-2xl lg:text-6xl w-full font-oswald tracking-thight text-black">
                    <Link href={`/groups/${group.id}`}>
                      <SafeHtml html={group.name} />
                    </Link>
                  </div>

                  <div className="flex justify-center items-center text-center">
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

                  <div>
                    <p className="mt-1 text-sm text-green-500">
                      {group.members.length} membres
                    </p>
                  </div>

                  {group.members.some(
                    (member) => member.user?.id === Number(userId),
                  ) ? (
                    <div className="text-sm text-blue-600">déjà membre</div>
                  ) : (
                    <JoinGroupButton
                      userId={Number(userId)}
                      groupId={group.id}
                    />
                  )}
                </div>
              </div>

              {/* DESCRIPTION */}
              <div className="mb-6 text-md lg:text-xl font-roboto rounded-lg bg-gray-50 p-4 text-gray-700">
                <SafeHtml html={group.description} />
              </div>

              {/* MEMBERS */}
              <div>
                <h3 className="mb-4 text-lg font-oswald text-gray-800">
                  Membres
                </h3>

                <div className="space-y-3">
                  {group.members.map((member) => (
                    <div
                      key={member.id}
                      className="flex items-center gap-3 rounded-lg border border-gray-200 p-3"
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
                              className="text-blue-600 font-roboto hover:underline"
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
