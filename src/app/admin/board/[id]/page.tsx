import { auth } from '@/auth';
import {
  fetchCustomerById,
  fetchLatestPost,
  fetchPostbyMorLike,
} from '@/src/app/datas/data';
import { redirect } from 'next/navigation';
import Data from './adminData';

export default async function Page(props: { params: { id: string } }) {
  const { id } = props.params;
  console.log('id reçu == ', id);

  const session = await auth(); // ✅ récup session serveur
  const userRole = session?.user?.role;
  console.log('Session utilisateur :', userRole);
  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  if (userRole !== 'ADMIN') {
    redirect('/actform');
  }

  const adminData = await fetchCustomerById(Number(id));

  //console.log('Données de l\'admin :', adminData);

  const lastPost = await fetchLatestPost();

  //console.log('Dernier post :', lastPost);

  const mostLikedPost = await fetchPostbyMorLike();

  //console.log('😋 Post le plus liké :', mostLikedPost);

  return (
    <div className="w-full">
      <Data admin={adminData} lastestPost={lastPost} mostLike={mostLikedPost} />
    </div>
  );
}
