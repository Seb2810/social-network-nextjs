/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from 'next/server';
import { findContacts, countUnreadMessages } from '../../datas/data';
import { auth } from '@/auth';

export async function GET(req: Request) {
  const session = await auth();
  console.log('session ', session);

  const { searchParams } = new URL(req.url);

  const userId = searchParams.get('userId');

  console.log('userId ', userId);

  const contacts = await findContacts(Number(userId));

  console.log('--->contacts ', contacts);

  // 🔥 ajouter unreadCount
  const conversationsWithUnread = await Promise.all(
    contacts.map(async (conv: any) => {
      const unreadCount = await countUnreadMessages(conv.id, Number(userId));

      return {
        ...conv,
        unreadCount,
      };
    }),
  );
  console.log('--->conversationsWithUnread ', conversationsWithUnread);
  return Response.json(conversationsWithUnread);
}
