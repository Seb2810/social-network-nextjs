import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { notRead } from '../../datas/data';

export async function GET(req: Request) {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const userId = Number(searchParams.get('userId'));

  const messages = await notRead(userId);

  return NextResponse.json({
    count: messages,
  });
}
