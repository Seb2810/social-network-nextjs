import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { fetchPostById } from '../../../datas/data';

export async function POST(
  request: Request,
  { params }: { params: { id: string } },
) {
  const session = await auth();
  const postId = await params.id;
  console.log('Session utilisateur :', session);

  console.log('ID du post à supprimer :', postId);

  if (session?.user?.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Not authenticated' }, { status: 401 });
  }

  try {
    const res = await fetchPostById(parseInt(postId));

    return NextResponse.json(res);
  } catch (error) {
    console.error(error);

    return NextResponse.json({ message: 'error Post' }, { status: 500 });
  }
}
