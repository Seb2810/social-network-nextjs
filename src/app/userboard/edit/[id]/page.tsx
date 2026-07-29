import { fetchPostById } from '@/src/app/datas/data';
import EditPostForm from './form';
import BackButton from '@/src/app/components/BackButton';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const article = await fetchPostById(parseInt(id));

  return (
    <div>
      <div className="text-gray-400 text-md lg:ml-16">
        <BackButton /> / Edit Article
      </div>
      <div className="mb-8 mt-4 text-2xl font-bold text-gray-800 tracking-tight lg:ml-16">
        ✏️ Edit Article
      </div>
      <EditPostForm article={article} />
    </div>
  );
}
