import Image from 'next/image';
import Link from 'next/link';
//import SafeHtml from "@/src/app/admin/detail/helper";
import SafeHtml from '@/src/app//components/SafeHtml';
import { auth } from '@/auth';
import JoinGroupButton from '@/src/app/components/joinButton';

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

export default async function AllGroupTable({ groups }: { groups: Group[] }) {
  const session = await auth();
  //id session
  const userId = session?.user?.id;

  // ✅ récup session serveur
  const userRole = session?.user?.role;
  console.log('Session utilisateur :', userRole);
  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  if (userRole !== 'ADMIN') {
    return <div>Accès refusé</div>;
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 text-4xl font-bold text-gray-800">Groupes</h1>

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
                    <h2 className="text-3xl w-full font-bold text-indigo-700">
                      <Link href={`/admin/admin-group/${group.id}`}>
                        <SafeHtml html={group.name} />
                      </Link>
                    </h2>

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
              <div className="mb-6 rounded-lg bg-gray-50 p-4 text-gray-700">
                <SafeHtml html={group.description} />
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
