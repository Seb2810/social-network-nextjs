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
import { FormGroupSchema } from '@/src/app/datas/definitions';
import { createGroup } from '@/src/app/datas/data';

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
  console.log('formData description', formData?.description);
  console.log('formData accessCode', formData?.accessCode);

  const validatedContactFormData = FormGroupSchema.safeParse(formData);

  console.log(validatedContactFormData?.data);

  if (!validatedContactFormData.success) {
    const formFieldErrors =
      validatedContactFormData.error.flatten().fieldErrors;

    return {
      errors: {
        title: formFieldErrors?.title,
        description: formFieldErrors?.description,
        accessCode: formFieldErrors?.accessCode,
      },
    };
  } else {
    // Prepare data for insertion into the database
    const { title, description, accessCode } = validatedContactFormData.data;

    console.log('validatedContactFormData name', title);
    console.log('validatedContactFormData email', description);
    console.log('validatedContactFormData password', accessCode);

    const result = await createGroup(
      accessCode,
      title,
      description,
      Number(sessionId),
    );

    return {
      success: true,
      message: result,
    };
  }
}
