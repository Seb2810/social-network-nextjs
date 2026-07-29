/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
'use server';
//const { PrismaClient , Prisma} = require('@prisma/client');
//import { PrismaClient,Prisma } from '@prisma/client';
//const prisma = new PrismaClient()
import { number, z } from 'zod';
//import postgres from 'postgres';
import bcrypt from 'bcrypt';
//import { animate } from "@material-tailwind/react/types/components/navbar";
import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import {
  IArticleInput,
  FormArticleSchema,
  Category,
} from '@/src/app/datas/definitions';

export async function sendData(formData: any) {
  const session = await auth();
  console.log('session from sendData', session);

  if (!session) {
    return {
      success: false,
      message: 'User not authenticated',
    };
  }

  const sessionId = session?.user?.id;
  console.log('sessionId from sendData', sessionId);

  console.log('formData title', formData?.title);
  console.log('formData content', formData?.content);
  console.log('formData category', formData?.category);

  const validatedContactFormData = FormArticleSchema.safeParse(formData);

  console.log(validatedContactFormData?.data);

  if (!validatedContactFormData.success) {
    const formFieldErrors =
      validatedContactFormData.error.flatten().fieldErrors;

    return {
      errors: {
        title: formFieldErrors?.title,
        content: formFieldErrors?.content,
        category: formFieldErrors?.category,
      },
    };
  } else {
    // Prepare data for insertion into the database
    const { title, content, category } = validatedContactFormData.data;

    console.log('validatedContactFormData name', title);
    console.log('validatedContactFormData email', content);
    console.log('validatedContactFormData password', category);

    const authorName = await prisma.user.findUnique({
      where: {
        id: parseInt(sessionId),
      },
      select: {
        name: true,
      },
    });

    console.log('===> authorName from prisma', authorName);

    const intUser = parseInt(sessionId);

    const intCat = parseInt(category);
    //get all category
    try {
      const allCategories = await prisma.category.findMany();
      console.log('allCategories from prisma', allCategories);
    } catch (err: any) {
      console.log('Database Error:');
      //throw new Error('Failed to fetch all customers.');
    }

    //get all category
    try {
      const allposts = await prisma.post.findMany();
      console.log('allCategories from prisma', allposts);
    } catch (err: any) {
      console.log('Database Error:');
      //throw new Error('Failed to fetch all customers.');
    }

    //get nested
    try {
      const usersWithPublishedPosts = await prisma.user.findMany({
        where: {
          posts: {
            some: {
              published: true,
            },
          },
        },
        include: {
          posts: {
            where: {
              published: true,
            },
            include: {
              categories: {
                include: {
                  category: true,
                },
              },
            },
          },
        },
      });
      console.log('show usersWithPublishedPosts', usersWithPublishedPosts);
    } catch (err: any) {
      console.log('Database Error:');
      //throw new Error('Failed to fetch all customers.');
    }

    //insert post with category
    try {
      const assignCategories = await prisma.post.create({
        data: {
          title: title,
          content: content,
          published: true,
          author: {
            connect: {
              id: intUser, // Connect to an existing user with ID 1
            },
          },

          categories: {
            create: [
              {
                assignedBy: authorName?.name || 'Unknown Author',
                assignedAt: new Date(),
                category: {
                  connect: {
                    id: intCat, // Connect to an existing category with ID 1
                  },
                },
              },
            ],
          },
        },
        include: {
          author: true,
          categories: {
            include: {
              category: true,
            },
          },
        },
      });
      console.log('assignCategories ', assignCategories);

      return {
        success: 'Your post was sent successfully!',
      };
    } catch (err: any) {
      console.log('Database Error:');
      //throw new Error('Failed to fetch all customers.');
    }
  }
}
