/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use server';
import {
  ActionComment,
  commentSchema,
  commentSchemaServer,
} from '@/src/app/datas/definitions';
import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

export async function addComment(data: any): Promise<ActionComment> {
  console.log('payload received', data);
  console.log('payload received id article ', data?.id);
  console.log('payload received userId ', data?.userId);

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
  //console.log('👉sessionName from comment on comment' , sessionName);

  //console.log('👉formData comment id' , data?.id);
  console.log('👉formData title', data?.title);
  console.log('👉formData content', data?.content);

  const validatedContactFormData = commentSchemaServer.safeParse(data);

  console.log(validatedContactFormData?.data);

  if (!validatedContactFormData.success) {
    const formFieldErrors =
      validatedContactFormData.error.flatten().fieldErrors;

    return {
      errors: {
        title: formFieldErrors?.title,
        content: formFieldErrors?.content,
        userId: formFieldErrors?.userId,
        id: formFieldErrors?.id,
      },
    };
  } else {
    console.log(
      '😂validatedContactFormData success',
      validatedContactFormData.data,
    );

    const { title, content, userId, id } = validatedContactFormData.data;

    console.log('validatedContactFormData name', title);
    console.log('validatedContactFormData email', content);
    console.log('validatedContactFormData id', id);
    console.log('validatedContactFormData userId', userId);

    const myId = parseInt(data?.id);

    console.log('myId', myId);

    if (data?.userId !== session?.user?.id) {
      return {
        success: false,
        //message: "User not authenticated",
      };
    }

    //insert nested
    try {
      const newComment = await prisma.comment.create({
        data: {
          title: data.title,
          content: data.content,

          authorId: Number(session.user.id),

          postId: Number(data.id),
        },
      });
      console.log('assignCategories ', newComment);
    } catch (err: any) {
      console.log('Database Error:');
      //throw new Error('Failed to fetch all customers.');
    }

    return {
      success: true,
    };
  }
}
