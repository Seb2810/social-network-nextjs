import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { DisActiveUserGroup } from '@/src/app/datas/data';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();

  console.log('Session utilisateur :', session);

  const { id } = await params;
  const parsedUserId = parseInt(id);

  console.log('ID de l user à désactiver :', parsedUserId);

  /*
  if (!session?.user) {
    return NextResponse.json(
      { message: "Not authenticated" },
      { status: 401 }
    );
  }
*/

  try {
    await DisActiveUserGroup(parsedUserId);

    return NextResponse.json({
      message: 'user désactivé',
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: 'Error while updating user status' },
      { status: 500 },
    );
  }
}
