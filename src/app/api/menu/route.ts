import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { getMenufindAll } from '@/src/app/datas/data';

export async function GET(
  //request: Request,
) {
  const session = await auth();

  console.log('Session utilisateur :', session);

  try {
    const menu = await getMenufindAll();
    console.log('returned menu ', menu);
    return NextResponse.json(menu);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: 'Error while updating post statut' },
      { status: 500 },
    );
  }
}
