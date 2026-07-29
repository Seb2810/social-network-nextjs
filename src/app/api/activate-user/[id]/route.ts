import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { reActiveUser } from '../../../datas/data';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();

  console.log('Session utilisateur :', session);

  const { id } = await params;
  const parsedUserId = parseInt(id);
  console.log("ID de l'utilisateur à supprimer totalement :", parsedUserId);

  if (!session?.user) {
    return NextResponse.json({ message: 'Not authenticated' }, { status: 401 });
  }

  // 🔐 sécurité
  if (session.user.role !== 'ADMIN')
    return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });

  try {
    await reActiveUser(parsedUserId);

    return NextResponse.json({
      message: 'User activated',
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: 'Error activating user' },
      { status: 500 },
    );
  }
}
