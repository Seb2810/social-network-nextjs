import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { CompletedeleteUser } from '../../../datas/data';

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ userId: string }> },
) {
  const session = await auth();

  console.log('Session utilisateur :', session);

  const { userId } = await params;
  const parsedUserId = parseInt(userId);
  console.log("ID de l'utilisateur à supprimer totalement :", parsedUserId);

  if (!session?.user) {
    return NextResponse.json({ message: 'Not authenticated' }, { status: 401 });
  }

  // 🔐 sécurité
  if (
    session.user.role !== 'ADMIN'
    //&& String(session.user.id) === String(parsedUserId)
  )
    //console.log("Rôle de l'utilisateur :", session.user.role, "ID de l'utilisateur :", session.user.id);
    return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });

  try {
    await CompletedeleteUser(parsedUserId);

    return NextResponse.json({
      message: 'User totally deleted',
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: 'Error deleting user' },
      { status: 500 },
    );
  }
}
