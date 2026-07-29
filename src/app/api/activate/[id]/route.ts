import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { ActiveUserGroup } from '@/src/app/datas/data';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();

  console.log('Session utilisateur :', session);

  const { id } = await params;
  const parsedUserId = parseInt(id);
  console.log('ID du post à publier :', parsedUserId);

  // 🔐 sécurité
  if (!session?.user) {
    return NextResponse.json({ message: 'Not authenticated' }, { status: 401 });
  }

  try {
    await ActiveUserGroup(parsedUserId);

    return NextResponse.json({
      message: 'post publié',
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: 'Error while updating post statut' },
      { status: 500 },
    );
  }
}
