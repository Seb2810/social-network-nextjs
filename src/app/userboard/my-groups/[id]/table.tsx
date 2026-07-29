import Image from 'next/image';
import SafeHtml from '@/src/app/components/SafeHtml';
import BackButton from '@/src/app/components/BackButton';
import Link from 'next/link';
import stripHtmlAndTruncate from '@/src/app/components/turncatehtml';
import EditButtonGpe from '@/src/app/components/BtnGrpe';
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
    isActive: boolean;
    user: {
      id: number;
      name: string;
    } | null;
  }[];
};

export default async function GroupTable({ groups }: { groups: Group[] }) {
  return (
    <div className="w-full">
      <div className="text-gray-400 text-md lg:ml-16">
        <BackButton /> /Groupes/ Mes groupes
      </div>
      <div className="mb-8 mt-4 text-2xl font-bold text-gray-800 tracking-tight lg:ml-16">
        ➡️ Mes Groupes
      </div>
      <div className="ml-16 w-3/4">
        {groups?.map((group) => (
          <div key={group.id} className="mb-2 w-full rounded-md bg-white p-4">
            <div className="flex flex-row lg:flex-col items-start gap-2 items-center border-b pb-4">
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
                  <div className="text-white rounded-full  m-4 text-center bg-green-500 w-40 lg:w-full box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-md px-4 py-2.5 focus:outline-none transition-colors duration-200">
                    <Link href={`/userboard/image-group/${String(group.id)}`}>
                      ➕ Ajouter une image
                    </Link>
                  </div>
                )}
              </div>

              <div className="text-4xl  font-bold text-blue-800 tracking-tight ml-4">
                <SafeHtml html={stripHtmlAndTruncate(group.name, 105)} />
              </div>
            </div>

            <div className="text-white rounded-full  m-4 text-center bg-blue-500 w-40 box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-md px-4 py-2.5 focus:outline-none transition-colors duration-200">
              <Link href={`/userboard/update-mygroup/${String(group.id)}`}>
                🛠️ Modifier
              </Link>
            </div>

            <div className="flex items-center justify-between border-b pb-4">
              <SafeHtml html={group.description} />
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full overflow-hidden transition-all duration-300 hover:shadow-3xl animate-fade-in">
              <div>
                <h3 className="mb-4 text-lg font-semibold text-gray-800">
                  Membres:{' '}
                  <span className="text-blue-500">
                    {group?.members.length || 0}
                  </span>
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

                      <div className="flex items-center justify-between w-full font-medium text-gray-800">
                        <span>{member.user?.name}</span>

                        <span className="text-sm text-gray-500">
                          {member.isActive ? '✅ Active' : '❌ Inactive'} &nbsp;
                          &nbsp;
                          {
                            <EditButtonGpe
                              id={member.id}
                              activate={member.isActive}
                            />
                          }
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
