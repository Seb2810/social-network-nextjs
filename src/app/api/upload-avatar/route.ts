import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import sharp from 'sharp';

export async function POST(req: Request) {
  try {
    console.log('UPLOAD START');

    const formData = await req.formData();

    console.log('FORM DATA:', [...formData.entries()]);

    const file = formData.get('file') as File | null;
    const userId = formData.get('userId') as string | null;

    console.log('FILE:', file);
    console.log('USER ID:', userId);

    if (!file) {
      return NextResponse.json({ error: 'Pas de fichier' }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();

    console.log('ARRAY BUFFER SIZE:', bytes.byteLength);

    const buffer = Buffer.from(bytes);

    console.log('BUFFER SIZE:', buffer.length);

    const resizedImageBuffer = await sharp(buffer)
      .resize(128, 128)
      .jpeg({ quality: 80 })
      .toBuffer();

    console.log('RESIZED BUFFER:', resizedImageBuffer.length);

    const updatedUser = await prisma.user.update({
      where: {
        id: Number(userId),
      },
      data: {
        image: resizedImageBuffer,
      },
    });

    console.log('USER UPDATED');

    return NextResponse.json({
      success: true,
      hasImage: !!updatedUser.image,
    });
  } catch (error) {
    console.error('UPLOAD ERROR:', error);

    return NextResponse.json({ error: 'Erreur upload' }, { status: 500 });
  }
}
