//import { PrismaClient } from '@prisma/client'

import bcrypt from 'bcryptjs';

// eslint-disable-next-line @typescript-eslint/no-require-imports
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function cleanDatabase() {
  await prisma.commentOnComment.deleteMany();
  await prisma.likecomments.deleteMany();
  await prisma.likelesscomments.deleteMany();

  await prisma.comment.deleteMany();

  await prisma.likes.deleteMany();
  await prisma.likeless.deleteMany();
  await prisma.categoriesOnPosts.deleteMany();

  await prisma.post.deleteMany();

  await prisma.category.deleteMany();

  await prisma.user.deleteMany();
}

async function main() {
  await cleanDatabase();

  const hashedPassword = await bcrypt.hash('1234Seb*', 10);

  const gaming = await prisma.category.upsert({
    where: { id: 1 },
    update: { name: 'Gaming' },
    create: { name: 'Gaming' },
  });

  const sport = await prisma.category.upsert({
    where: { id: 2 },
    update: { name: 'Sport' },
    create: { name: 'Sport' },
  });

  const news = await prisma.category.upsert({
    where: { id: 3 },
    update: { name: 'Current news' },
    create: { name: 'Current news' },
  });

  await prisma.category.upsert({
    where: { id: 4 }, // Change this to the id of the category you want to update
    update: { name: 'Art' },
    create: { name: 'Art' },
  });

  const coding = await prisma.category.upsert({
    where: { id: 5 }, // Change this to the id of the category you want to update
    update: { name: 'Coding' },
    create: { name: 'Coding' },
  });

  await prisma.category.upsert({
    where: { id: 6 }, // Change this to the id of the category you want to update
    update: { name: 'Job' },
    create: { name: 'Job' },
  });

  await prisma.category.upsert({
    where: { id: 7 }, // Change this to the id of the category you want to update
    update: { name: 'Weather' },
    create: { name: 'Weather' },
  });

  await prisma.category.upsert({
    where: { id: 8 }, // Change this to the id of the category you want to update
    update: { name: 'Food' },
    create: { name: 'Food' },
  });

  await prisma.category.upsert({
    where: { id: 9 }, // Change this to the id of the category you want to update
    update: { name: 'Comics' },
    create: { name: 'Comics' },
  });

  await prisma.category.upsert({
    where: { id: 10 }, // Change this to the id of the category you want to update
    update: { name: 'Animals' },
    create: { name: 'Animals' },
  });

  await prisma.category.upsert({
    where: { id: 11 }, // Change this to the id of the category you want to update
    update: { name: 'Film' },
    create: { name: 'Film' },
  });

  // =========================
  // 👤 USER (Alice)
  // =========================

  const alice = await prisma.user.upsert({
    where: { email: 'alice@prisma.io' },
    update: {},
    create: {
      email: 'alice@prisma.io',
      name: 'Alice',
      password: hashedPassword,
      role: 'USER', // ⭐ IMPORTANT
      posts: {
        create: {
          title: 'Check out Mario Bros on Wii',
          content: 'Game blocked at level 10',
          published: true,

          // ⭐ RELATION CATEGORY
          categories: {
            create: [
              {
                categoryId: gaming.id,
                assignedBy: 'system',
              },
            ],
          },
        },
      },
    },
  });

  // =========================
  // 👤 USER (Bob)
  // =========================

  const bob = await prisma.user.upsert({
    where: { email: 'bob@prisma.io' },
    update: {},
    create: {
      email: 'bob@prisma.io',
      name: 'Bob',
      password: hashedPassword,
      role: 'USER', // ⭐ IMPORTANT
      posts: {
        create: [
          {
            title: 'Follow Prisma on Twitter',
            content: 'https://twitter.com/prisma',
            published: true,
            categories: {
              create: [
                {
                  categoryId: news.id,
                  assignedBy: 'system',
                },
              ],
            },
          },
          {
            title: 'Next.js 15 features',
            content: 'New features are amazing',
            published: true,
            categories: {
              create: [
                {
                  categoryId: coding.id,
                  assignedBy: 'system',
                },
              ],
            },
          },
        ],
      },
    },
  });

  // =========================
  // 👤 USER (Sebastian)
  // =========================

  const sebastien = await prisma.user.upsert({
    where: { email: 'sebastien@prisma.io' },
    update: {},
    create: {
      email: 'sebastien@prisma.io',
      name: 'Sebastien',
      password: hashedPassword,
      role: 'USER', // ⭐ IMPORTANT
      posts: {
        create: [
          {
            title: 'My best creation in Prisma',
            content: 'https://twitter.com/prisma',
            published: true,
            categories: {
              create: [
                {
                  categoryId: news.id,
                  assignedBy: 'system',
                },
              ],
            },
          },
          {
            title: 'Next.js 16 features',
            content: 'New features are amazing with this version',
            published: true,
            categories: {
              create: [
                {
                  categoryId: coding.id,
                  assignedBy: 'system',
                },
              ],
            },
          },
        ],
      },
    },
  });

  // =========================
  // 👤 USER (Victor)
  // =========================

  const victor = await prisma.user.upsert({
    where: { email: 'victor@prisma.io' },
    update: {},
    create: {
      email: 'victor@prisma.io',
      name: 'Victor',
      password: hashedPassword,
      role: 'USER', // ⭐ IMPORTANT
      posts: {
        create: [
          {
            title: 'The BARCA is the best team in the world',
            content: 'https://twitter.com/prisma',
            published: true,
            categories: {
              create: [
                {
                  categoryId: sport.id,
                  assignedBy: 'system',
                },
              ],
            },
          },
          {
            title: 'Follow the Olympics 2026',
            content: 'The champions are amazing',
            published: true,
            categories: {
              create: [
                {
                  categoryId: sport.id,
                  assignedBy: 'system',
                },
              ],
            },
          },
        ],
      },
    },
  });

  // =========================
  //  🔥 ADMIN
  // =========================

  const admin = await prisma.user.upsert({
    where: { email: 'admin@prisma.io' },
    update: {},
    create: {
      email: 'admin@prisma.io',
      name: 'Admin',
      password: hashedPassword,
      role: 'ADMIN', // ⭐ ADMIN ICI
      posts: {
        create: {
          title: 'Admin announcement',
          content: 'Welcome to admin dashboard',
          published: true,
          categories: {
            create: [
              {
                categoryId: news.id,
                assignedBy: 'admin',
              },
            ],
          },
        },
      },
    },
  });

  console.log({ admin, alice, bob, sebastien, victor, gaming, sport, news });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
