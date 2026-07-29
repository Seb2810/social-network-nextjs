import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import sharp from 'sharp';

export async function POST(req: Request) {
  try {
    console.log('UPLOAD START');

    const formData = await req.formData();

    console.log('FORM DATA:', [...formData.entries()]);

    const file = formData.get('file') as File | null;
    const groupId = formData.get('groupId') as string | null;

    console.log('FILE:', file);
    console.log('GROUP ID:', groupId);

    if (!file) {
      return NextResponse.json({ error: 'Pas de fichier' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();

    console.log('ARRAY BUFFER SIZE:', bytes.byteLength);

    const buffer = Buffer.from(bytes);

    console.log('BUFFER SIZE:', buffer.length);

    const resizedImageBuffer = await sharp(buffer)
      .resize(328, 328)
      .jpeg({ quality: 80 })
      .toBuffer();

    console.log('RESIZED BUFFER:', resizedImageBuffer.length);

    const updatedUser = await prisma.group.update({
      where: {
        id: Number(groupId),
      },
      data: {
        image: resizedImageBuffer,
      },
    });

    console.log('GROUP UPDATED');

    return NextResponse.json({
      success: true,
      hasImage: !!updatedUser.image,
    });
  } catch (error) {
    console.error('UPLOAD ERROR:', error);

    return NextResponse.json({ error: 'Erreur upload' }, { status: 500 });
  }
}
