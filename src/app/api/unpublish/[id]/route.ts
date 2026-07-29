import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { UnPublishPost } from '../../../datas/data';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();

  console.log('Session utilisateur :', session);

  const { id } = await params;
  const parsedUserId = parseInt(id);
  console.log('ID du post à dépublier :', parsedUserId);

  // 🔐 sécurité
  if (!session?.user) {
    return NextResponse.json({ message: 'Not authenticated' }, { status: 401 });
  }

  try {
    await UnPublishPost(parsedUserId);

    return NextResponse.json({
      message: 'post désactivé',
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: 'Error while updating post statut' },
      { status: 500 },
    );
  }
}
