import {
  fetchLatestPost,
  fetchPostbyMorLike,
  userPost,
  lastCategories,
} from '@/src/app/datas/data';

import HomeData from '@/src/app/home/table';
import HomeDataRight from '@/src/app/home/rightMenu';

export default async function Home() {
  const lastPost = await fetchLatestPost();
  const mostLikedPost = await fetchPostbyMorLike();
  const userTop = await userPost();
  const categories = await lastCategories();

  return (
    <div className="flex flex-col lg:flex-row w-full">
      <HomeData lastestPost={lastPost} mostLike={mostLikedPost} />

      <HomeDataRight userTop={userTop} categories={categories} />
    </div>
  );
}
