import { fetchPostById } from '@/src/app/datas/data';
import EditPostForm from './form';

export async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = await fetchPostById(parseInt(id));

  return (
    <div>
      <h1>Edit Article</h1>
      <div className="flex flex-row min-h-screen justify-center items-center mt-4 mb-4">
        <EditPostForm article={article} />
      </div>
    </div>
  );
}
