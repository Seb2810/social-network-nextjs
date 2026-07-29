import { prisma } from '@/lib/prisma';

export async function GET(
  req: Request,
  { params }: { params: { id: string } },
) {
  try {
    const group = await prisma.group.findUnique({
      where: {
        id: Number(params.id),
      },
      select: {
        image: true,
      },
    });

    if (!group || !group.image) {
      return new Response(null, {
        status: 404,
      });
    }

    return new Response(Buffer.from(group.image), {
      status: 200,
      headers: {
        'Content-Type': 'image/jpeg',
        'Cache-Control': 'public, max-age=31536000',
      },
    });
  } catch (error) {
    console.error(error);

    return new Response(null, {
      status: 500,
    });
  }
}
