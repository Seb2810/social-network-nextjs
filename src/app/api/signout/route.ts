import { NextResponse } from 'next/server';
import { auth, signOut } from '@/auth';
import { cookies } from 'next/headers';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function GET(request: Request) {
  const session = await auth();

  if (session?.user) {
    //signOut()
    const cookieStore = await cookies();
    cookieStore.delete('session');
    cookieStore.delete('authjs.session-token');
    cookieStore.delete('authjs.callback-url');
    console.log('session cookie deleted');

    return new NextResponse(
      JSON.stringify({
        status: 'disconnect',
        message: 'You are not logged out from session auth',
      }),
      { status: 200 },
    );
  }

  return NextResponse.json({
    authenticated: !!session,
    session,
  });
}
