import { auth } from '@/auth';
import { getMenufindAll } from '@/src/app/datas/data';
import { redirect } from 'next/navigation';
import BackButton from '@/src/app/components/BackButton';
import CreateData from './create';
import Items from './Items';
//import EditPostForm from './form';

export default async function Page({ params }: { params: { id: string } }) {
  const { id } = await params;
  console.log('🔥 🔥 🔥  id ', id);

  //const data = await getMenubyId(parseInt(id));

  const menuData = await getMenufindAll();
  //console.log('menuData ' , menuData)

  const session = await auth(); // ✅ récup session serveur

  const userRole = session?.user?.role;
  // console.log('Session utilisateur role :', userRole);

  //✅ securisation si l'id de la session ne correspond pas à l'id dans les params, redirige vers login
  if (userRole !== 'ADMIN') {
    redirect('/actform');
  }

  return (
    <div className="w-full">
      <div className="text-gray-400 text-md lg:ml-16">
        <BackButton /> /Admin Parameters / Edit Menu
      </div>
      <div className="font-bold text-2xl mb-2 mt-4 tracking-tight  lg:ml-16 text-xl md:text-2xl">
        ⚙️ ADMIN EDIT MENU
      </div>
      <div className="flex flex-col items-center mt-4 mb-4">
        <div className="text-gray-400 text-md mb-3">Menu list</div>
        <Items menus={menuData ?? []} initialMenu={menuData?.[0] ?? null} />
      </div>

      <div className="flex flex-row min-h-screen justify-center items-center mt-4 mb-4">
        <div className="text-gray-400 text-md lg:ml-16">➕ Menu ajouter</div>
        <CreateData />
      </div>
    </div>
  );
}
