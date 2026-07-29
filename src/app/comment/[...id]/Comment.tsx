/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use server';
//import "server-only";
import {
  ActionComment,
  commentSchema,
  onActionOnComment,
  onCommentSchema,
} from '@/src/app/datas/definitions';
import { auth } from '@/auth';
// eslint-disable-next-line @typescript-eslint/no-require-imports
//const { PrismaClient , Prisma} = require('@prisma/client');
//import { PrismaClient,Prisma } from '@prisma/client';
//const prisma = new PrismaClient()
import { prisma } from '@/lib/prisma';

export async function addComment(data: any): Promise<onActionOnComment> {
  console.log('payload received', data);

  const session = await auth();
  console.log('session from sendData', session);

  if (!session) {
    return {
      success: false,
      //message: "User not authenticated",
    };
  }

  const sessionId = session?.user?.id;
  const sessionName = session?.user?.name;
  console.log('👉sessionId from comment on comment', sessionId);
  console.log('👉sessionName from comment on comment', sessionName);

  console.log('👉formData id', data?.postId);
  console.log('👉formData comment id', data?.commentId);
  console.log('👉formData title', data?.title);
  console.log('👉formData content', data?.content);

  const validatedContactFormData = onCommentSchema.safeParse(data);

  console.log(validatedContactFormData?.data);

  if (!validatedContactFormData.success) {
    const formFieldErrors =
      validatedContactFormData.error.flatten().fieldErrors;

    return {
      errors: {
        title: formFieldErrors?.title,
        content: formFieldErrors?.content,
        postId: formFieldErrors?.postId,
        commentId: formFieldErrors?.commentId,
      },
    };
  } else {
    const { postId, commentId, title, content } = validatedContactFormData.data;
    console.log('validatedContactFormData name', commentId);
    console.log('validatedContactFormData email', postId);
    console.log('validatedContactFormData name', title);
    console.log('validatedContactFormData email', content);
    //console.log('validatedContactFormData password' , commentor)

    //get user id
    //get comment by id to connect with comment on comment
    const myId = parseInt(commentId);

    const existingComment = await prisma.comment.findUnique({
      where: { id: myId },
    });

    if (!existingComment && isNaN(myId)) {
      return {
        success: false,
        // message: "Comment not found",
      };
    }
    //insert nested
    try {
      const newComment = await prisma.commentOnComment.create({
        data: {
          commentId: Number(commentId),
          authorId: Number(sessionId),
          title: title,
          content: content,
        },
      });
      console.log('comment on comment added OK ==> ', newComment);
    } catch (err: any) {
      console.log('Database Error:', err);
      //throw new Error('Failed to fetch all customers.');
    }

    return {
      success: true,
    };
  }
}
