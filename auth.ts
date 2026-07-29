/* eslint-disable @typescript-eslint/no-explicit-any */
//'use server';
import NextAuth from 'next-auth';
import { Session } from 'next-auth';
import { JWT } from 'next-auth/jwt';
import Credentials from 'next-auth/providers/credentials';
import Google from 'next-auth/providers/google';
import { authConfig } from './auth.config';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

type DBUser = {
  id: number;
  email: string;
  name: string;
  password: string | null;
  role: string;
  isActive: boolean;
};

async function getUser(email: string): Promise<DBUser | null> {
  try {
    return await prisma.user.findUnique({
      where: { email },
    });
  } catch (error) {
    console.error('Failed to fetch user:', error);
    return null;
  }
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,

  providers: [
    Credentials({
      name: 'Credentials',
      credentials: {
        email: { label: 'email', type: 'text' },
        password: { label: 'password', type: 'password' },
      },

      async authorize(credentials) {
        const parsed = z
          .object({
            email: z.string().email(),
            password: z.string().min(6),
          })
          .safeParse(credentials);

        if (!parsed.success) return null;

        const { email, password } = parsed.data;

        const user = await getUser(email);

        if (!user || !user.password) return null;

        if (!user.isActive) {
          throw new Error('Compte supprimé ou désactivé');
        }

        const match = await bcrypt.compare(password, user.password);
        if (!match) return null;

        return {
          id: user.id.toString(),
          email: user.email,
          name: user.name,
          role: user.role,
        };
      },
    }),

    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  basePath: '/api/auth',
  session: {
    strategy: 'jwt',
  },

  callbacks: {
    // ✅ GOOGLE LOGIN + CREATE USER
    async signIn({ user, account }) {
      if (account?.provider === 'google') {
        const existingUser = await prisma.user.findUnique({
          where: { email: user.email! },
        });

        if (!existingUser) {
          await prisma.user.create({
            data: {
              email: user.email!,
              name: user.name,
              image: null,
              password: null,
            },
          });
        }
      }
      return true;
    },

    // ✅ JWT
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.email = user.email;
        token.name = user.name;
        token.role = (user as any).role || 'USER';
      }
      return token;
    },

    // ✅ SESSION
    async session({ session, token }: { session: Session; token: JWT }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.email = token.email as string;
        session.user.name = token.name as string;
        session.user.role = token.role as string;
      }
      return session;
    },

    // ✅ AUTHORIZED (middleware)
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const role = auth?.user?.role;

      if (nextUrl.pathname.startsWith('/admin')) {
        return isLoggedIn && role === 'ADMIN';
      }

      if (nextUrl.pathname.startsWith('/query')) {
        return isLoggedIn;
      }

      return true;
    },
  },
});
