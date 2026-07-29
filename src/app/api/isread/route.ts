import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { readOk } from '@/src/app/datas/data';

export async function POST(req: Request) {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { conversationId, userId } = await req.json();

  try {
    const read = await readOk(conversationId, userId);

    console.log('UPDATED:', read);

    return NextResponse.json({
      message: 'Messages marked as read',
      count: read.count,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: 'Error marking message as read' },
      { status: 500 },
    );
  }
}
