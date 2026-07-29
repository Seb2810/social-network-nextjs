import { NextResponse } from 'next/server';
import {
  findConversationById,
  getOrCreateConversation,
} from '../../datas/data';
import { auth } from '@/auth';

export async function GET(req: Request) {
  const session = await auth();
  console.log('session ', session);

  const { searchParams } = new URL(req.url);

  const conversationId = searchParams.get('conversationId');

  console.log('conversationId ', conversationId);

  const conversation = await findConversationById(Number(conversationId));

  console.log('--->conversation ', conversation);

  return NextResponse.json(conversation);
}

export async function POST(req: Request) {
  try {
    const { user1Id, user2Id } = await req.json();
    console.log('--------->user1Id ', user1Id);
    console.log('--------->user2Id ', user2Id);

    const session = await auth();
    console.log('session ', session);

    const conversation = await getOrCreateConversation(
      Number(user1Id),
      Number(user2Id),
    );

    if (!conversation) {
      return NextResponse.json(
        { error: 'Conversation is null' },
        { status: 500 },
      );
    }

    return NextResponse.json(conversation);
  } catch (error) {
    console.error(error);

    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
