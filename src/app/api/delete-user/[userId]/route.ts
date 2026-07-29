import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { deleteUser } from '../../../datas/data';

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ userId: string }> },
) {
  const session = await auth();
  //const userId =  parseInt(params.userId);
  console.log('Session utilisateur :', session);

  const { userId } = await params;
  const parsedUserId = parseInt(userId);
  console.log("ID de l'utilisateur à supprimer :", parsedUserId);

  if (!session?.user) {
    return NextResponse.json({ message: 'Not authenticated' }, { status: 401 });
  }

  // 🔐 sécurité
  /*
  if (String(session.user.id) !== String(parsedUserId)) {
    return NextResponse.json(
      { message: "Unauthorized" },
      { status: 403 }
    );
  }
    */
  // 🔐 ADMIN ONLY
  if (session.user.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 403 });
  }

  try {
    await deleteUser(parsedUserId);

    return NextResponse.json({
      message: 'User deleted',
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: 'Error deleting user' },
      { status: 500 },
    );
  }
}
