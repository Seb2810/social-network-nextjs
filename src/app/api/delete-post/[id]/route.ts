import { NextResponse } from 'next/server';
import { auth } from '@/auth';
import { deletePost } from '../../../datas/data';

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } },
) {
  const session = await auth();
  const postId = await params.id;
  console.log('Session utilisateur :', session);

  console.log('ID du post à supprimer :', postId);

  if (!session?.user?.role || session.user.role !== 'ADMIN') {
    return NextResponse.json({ message: 'Not authenticated' }, { status: 401 });
  }

  try {
    await deletePost(parseInt(postId));

    return NextResponse.json({
      message: 'Post deleted',
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: 'Error deleting post' },
      { status: 500 },
    );
  }
}
