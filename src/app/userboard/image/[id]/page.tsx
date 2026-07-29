import BackButton from '@/src/app/components/BackButton';
import AvatarUpload from './table';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  console.log('id :', id);

  return (
    <div className="w-full">
      <div className="text-gray-400 text-md lg:ml-16">
        <BackButton /> / Upload Image
      </div>
      <AvatarUpload id={id} />
    </div>
  );
}
