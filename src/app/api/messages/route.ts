import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { getMessages, sendMessage } from '../../datas/data';

export async function POST(req: Request) {
  const session = await auth();

  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { conversationId, content } = await req.json();
  console.log('conversationId ', conversationId);
  console.log('content ', content);

  const message = await sendMessage(
    conversationId,
    Number(session.user.id),
    content,
  );

  return NextResponse.json(message);
}

export async function GET(req: Request) {
  const session = await auth();
  console.log('session ', session);
  const { searchParams } = new URL(req.url);
  const conversationId = searchParams.get('conversationId');
  console.log('conversationId ', conversationId);

  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const mymessage = await getMessages(Number(conversationId));
  console.log('mymessage ', mymessage);
  return NextResponse.json(mymessage);
}
