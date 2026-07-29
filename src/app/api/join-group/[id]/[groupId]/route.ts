import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { joinGroup } from '@/src/app/datas/data';

export async function GET(
  request: Request,
  { params }: { params: { id: string; groupId: string } },
) {
  const session = await auth();
  //id du l'user qui fait la requete
  const requestId = await params.id;
  //id du groupe que l'user veut rejoindre
  const groupId = await params.groupId;

  console.log('Session utilisateur :', session);
  console.log('ID de l user qui fait la requete:', requestId);
  console.log('ID du groupe à rejoindre :', groupId);

  //id session
  const userId = session?.user?.id;
  //id de la session doit correspondre à l'id dans les params, sinon redirige vers login
  console.log('Session utilisateur :', userId);

  if (String(userId) !== String(requestId)) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const res = await joinGroup(parseInt(requestId), parseInt(groupId));

    return NextResponse.json(res);
  } catch (error) {
    console.error(error);

    return NextResponse.json({ message: 'error Post' }, { status: 500 });
  }
}
