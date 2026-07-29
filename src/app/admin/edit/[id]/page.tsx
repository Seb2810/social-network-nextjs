//import { fetchPostById } from '@/src/app/datas/data';
import { fetchPostById } from '@/src/app/datas/data';
import EditPostForm from './form';

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const article = await fetchPostById(parseInt(id));

  return (
    <div>
      <h1>Edit Article</h1>

      <EditPostForm article={article} />
    </div>
  );
}
