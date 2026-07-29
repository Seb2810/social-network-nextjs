import { fetchGroupByGroupId } from '@/src/app/datas/data';
import BackButton from '@/src/app/components/BackButton';
import EditGroupForm from './FormGroup';
import { auth } from '@/auth';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const session = await auth();

  const userId = session?.user?.id;

  console.log('userId ', userId);

  const groups = await fetchGroupByGroupId(parseInt(id));

  const group = groups?.[0];

  if (!group || group.ownerId !== Number(userId)) {
    return <div>Group not found</div>;
  }

  return (
    <div>
      <div className="text-gray-400 text-md lg:ml-16">
        <BackButton /> / Edit Group
      </div>
      <div className="mb-8 mt-4 text-2xl font-bold text-gray-800 tracking-tight lg:ml-16">
        🛠️ Edit Group
      </div>
      <EditGroupForm group={group} />
    </div>
  );
}
