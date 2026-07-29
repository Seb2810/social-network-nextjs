/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use server';

import { Likes } from '@/src/app/datas/definitions';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { PrismaClient, Prisma } = require('@prisma/client');
//import { PrismaClient,Prisma } from '@prisma/client';
const prisma = new PrismaClient();

export async function addLike(commentId: number): Promise<any> {
  console.log('postId ', commentId);

  try {
    const like = await prisma.likecomments.upsert({
      where: {
        commentId: commentId,
      },
      update: {
        likecount: { increment: 1 },
      },
      create: {
        likecount: 1,
        commentId: commentId,
      },
    });
    console.log('SUCCESS LIKE');
  } catch (err: any) {
    console.log('Database Error:');
    //throw new Error('Failed to fetch all customers.');
  }

  return {
    success: true,
  };
}

export async function addLikeLess(postId: number): Promise<any> {
  console.log('postId ', postId);
  try {
    const like = await prisma.likelesscomments.upsert({
      where: {
        commentId: postId,
      },
      update: {
        likeless: { increment: 1 },
      },
      create: {
        likeless: 1,
        commentId: postId,
      },
    });
    console.log('SUCCESS LIKE Less');
  } catch (err: any) {
    console.log('Database Error:');
    //throw new Error('Failed to fetch all customers.');
  }

  return {
    success: true,
  };
}
