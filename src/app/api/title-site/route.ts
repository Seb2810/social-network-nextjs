import { NextResponse } from 'next/server';
import { siteTitle } from '@/src/app/datas/data';

export async function GET(
  //request: Request,
) {
  try {
    console.log('--> route returned title ');

    const title = await siteTitle();

    console.log('returned title ', title);

    return NextResponse.json(title);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: 'Error while updating post statut' },
      { status: 500 },
    );
  }
}
