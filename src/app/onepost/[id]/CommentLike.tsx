/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use server';

import { Likes } from '@/src/app/datas/definitions';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { PrismaClient, Prisma } = require('@prisma/client');
//import { PrismaClient,Prisma } from '@prisma/client';
const prisma = new PrismaClient();

export async function addLikeComment(commentId: number): Promise<any> {
  console.log('👀 commentId  ajouter un like comment-> ', commentId);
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
    return {
      success: true,
    };
  } catch (err: any) {
    console.log('Database Error:');
    //throw new Error('Failed to fetch all customers.');
  }
}

export async function addLikeLessComment(commentId: number): Promise<any> {
  console.log('commentId likeless Comment->', commentId);
  try {
    const like = await prisma.likelesscomments.upsert({
      where: {
        commentId: commentId,
      },
      update: {
        likeless: { increment: 1 },
      },
      create: {
        likeless: 1,
        commentId: commentId,
      },
    });
    console.log('SUCCESS LIKE Less');
    return {
      success: true,
    };
  } catch (err: any) {
    console.log('Database Error:');
    //throw new Error('Failed to fetch all customers.');
  }
}
