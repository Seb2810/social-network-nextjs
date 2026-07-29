'use server';
/* eslint-disable @typescript-eslint/no-explicit-any */
//const { PrismaClient } = require('@prisma/client');
import DOMPurify from 'dompurify';
import { prisma } from '@/lib/prisma';
import { PostWithRelations } from './definitions';
import bcrypt from 'bcryptjs';
//import { title } from 'process';
//const prisma = new PrismaClient();

export async function fetchPostbyMorLike() {
  try {
    const topPosts = await prisma.post.findMany({
      where: {
        groupId: null,
        published: true,
      },
      include: {
        author: true,
        likes: true,
      },

      orderBy: {
        likes: {
          _count: 'desc',
        },
      },

      take: 5,
    });

    return topPosts;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchCustomers() {
  //   const customers  = await prisma.user.findMany()
  try {
    const customers = await prisma.user.findMany();

    return customers;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchCustomerslimits(limit: number, offset: number) {
  try {
    const customers = await prisma.user.findMany({
      take: limit,
      skip: offset,
      orderBy: {
        id: 'asc',
      },
    });

    return customers;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers with limit.');
  }
}

export async function fetchComment(id: number) {
  try {
    const rows = await prisma.comment.findUnique({
      where: {
        id: id,
      },
    });
    console.log('prisma rows id comment found: ', rows);
    return rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchCustomersCount() {
  try {
    const CountCustomer = await prisma.user.count();

    console.log('prisma count  ', CountCustomer);
    return CountCustomer;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

/*
export async function fetchPostById(id: number) {

  try {
    const  rows  = await prisma.post.findUnique({
  where: {id}, 
  include: {
    author: true,
    categories: {
      include: {
        category: true,
      },
    },
  },
});
    console.log('prisma rows id  ' , rows)
    return rows

}catch (err) {
  console.error('Database Error:', err);
  throw new Error('Failed to fetch all customers.');
}
}

*/

/*
👉Prisma te donne accès à :
tous les types de ton schema (User, Post, etc.)
et surtout des utilitaires comme Prisma.PostGetPayload
que fait Prisma.PostGetPayload ?
Il te permet de définir un type TypeScript qui correspond exactement
 à ce que Prisma renvoie lorsque tu fais une requête avec des relations incluses.
 ca simplifie le retour pour des requêtes complexes avec des relations imbriquées.

*/
export async function fetchPostById(id: number): Promise<PostWithRelations> {
  return await prisma.post.findUnique({
    where: { id },
    include: {
      author: true,
      group: true,
      categories: {
        include: {
          category: true,
        },
      },
    },
  });
}

export async function fetchLatestPost() {
  try {
    const latestPost = await prisma.post.findMany({
      where: {
        groupId: null,
        published: true,
      },
      include: {
        author: true,
      },
      orderBy: {
        id: 'desc',
      },
      take: 5,
    });
    return latestPost;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch latest post.');
  }
}

export async function fetchCustomerInfo(id: number) {
  console.log('fetchCustomerInfo id ', id);

  try {
    const rows = await prisma.user.findUnique({
      where: {
        id: id,
      },
      include: {
        info: true,
      },
    });
    console.log('prisma rows id  ', rows);

    return rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchCustomerById(id: number) {
  console.log('fetchCustomerById id ', id);

  try {
    const rows = await prisma.user.findFirst({
      where: {
        id: id,
      },
    });
    console.log('prisma rows id  ', rows);

    return rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function AddArticle(
  title: string,
  content: string,
  user: string,
  category: string,
) {
  const cleanContent = DOMPurify.sanitize(content, {
    FORBID_TAGS: ['script', 'style', 'iframe'],
    FORBID_ATTR: ['onerror', 'onclick', 'onload'],
  });
  try {
    const postrow = await prisma.post.create({
      data: {
        title: title,
        content: cleanContent,
        author: {
          connect: { id: Number(user) }, // si user = id
        },
        categories: {
          create: [
            {
              assignedBy: user,
              assignedAt: new Date(),
              category: {
                create: {
                  name: category,
                },
              },
            },
          ],
        },
      },
    });

    return postrow;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to add article');
  }
}

export async function GetArticle() {
  try {
    const post = await prisma.post.findMany({
      include: {
        author: true,
      },
    });
    console.log('==> post : ', post);
    return post;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all posts.');
  }
}

export async function FetchCategoies() {
  try {
    const categories = await prisma.category.findMany({
      orderBy: {
        id: 'asc',
      },
    });

    return categories;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all categories .');
  }
}

export async function fetchPostLimits(
  limit: number,
  offset: number,
  sort: string,
  order: 'asc' | 'desc',
) {
  const allowedSortFields = ['id', 'title'];

  const safeSort = allowedSortFields.includes(sort) ? sort : 'id';

  try {
    const customers = await prisma.post.findMany({
      where: {
        groupId: null,
        published: true,
      },
      include: {
        author: true,
      },
      take: limit,
      skip: offset,
      orderBy: {
        [safeSort]: order,
      },
    });

    return customers;
  } catch (err) {
    console.error('Database Error limit post', err);
    throw new Error('Failed to fetch all customers with limit.');
  }
}

export async function fetchPostCount() {
  try {
    const CountCustomer = await prisma.post.count();

    console.log('prisma count post ', CountCustomer);
    return CountCustomer;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchCommentById(id: number) {
  console.log('Comment PostId ==> ', id);

  try {
    const rows = await prisma.comment.findMany({
      where: {
        postId: id,
      },
    });
    console.log('prisma rows id comment result : ', rows);

    const result = {
      commentId: 0,
      count: 0,
      details: [] as Array<{ commentId: number; count: number }>, // Adjust the type as needed
    };

    const resData = {
      myarray: [] as Array<{
        id: number;
        commentor: string;
        content: string;
        title: string;
        postId: number;
        count: number;
      }>,
    };

    await Promise.all(
      rows.map(async (value: any) => {
        console.log('array id comment ', value.id);
        const countValue = await getCountOnComment(value.id);
        console.log('array id countval ', countValue);

        result.details.push({
          commentId: value.id, // Adjust based on your comment structure
          count: countValue, // Adjust based on your comment structure
        });

        resData.myarray.push({
          id: value.id,
          commentor: value.commentor,
          content: value.content,
          title: value.title,
          postId: value.postId,
          count: countValue,
        });
      }),
    );

    console.log('result ----> ', result.details);
    console.log('resData.myarray ----> ', resData.myarray);

    const dataComposite = resData.myarray;

    return dataComposite;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchOnCommentId(id: number) {
  console.log('..................recieved id ', id);

  try {
    const rows = await prisma.comment.findUnique({
      where: {
        id: id,
      },
      include: {
        author: true,
        likecomments: true,
        Likelesscomment: true,
      },
    });
    console.log('prisma rows id comment ', rows);

    return rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchCommentOn(id: number) {
  console.log('Comment PostId ==> ', id);

  try {
    const rows = await prisma.commentOnComment.findMany({
      where: {
        commentId: id,
      },
      include: {
        author: true,
      },
      orderBy: [
        {
          id: 'desc',
        },
      ],
    });
    console.log('prisma rows id comment result : ', rows);
    // rows.forEach((row: { commentId: any; }) => console.log(row.commentId));
    return rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function getCountbyComment(id: number) {
  try {
    const CountCustomer = await prisma.comment.count({
      where: {
        postId: id,
      },
    });

    console.log('prisma count comments by post ', CountCustomer);
    return CountCustomer;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function getCountOnComment(id: number) {
  try {
    const CountCustomer = await prisma.commentOnComment.count({
      where: {
        commentId: id,
      },
    });

    console.log(
      'prisma count comments on comment by comment ',
      id,
      'oncomment id',
      CountCustomer,
    );

    console.log('result ', CountCustomer);
    return CountCustomer;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchLikes(postId: number) {
  try {
    const rows = await prisma.likes.findUnique({
      where: {
        postId: postId,
      },
    });
    console.log('prisma rows like ', rows);

    return rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchLikeLess(postId: number) {
  try {
    const rows = await prisma.likeless.findUnique({
      where: {
        postId: postId,
      },
    });
    console.log('prisma rows likeless ', rows);

    return rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchLikesComment(commentId: number) {
  console.log('commentId ', commentId);
  try {
    const rows = await prisma.likecomments.findUnique({
      where: {
        commentId: commentId,
      },
    });
    console.log('prisma rows like ', rows);

    return rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchLikeLessComment(commentId: number) {
  console.log('commentId ', commentId);
  try {
    const rows = await prisma.likelesscomments.findUnique({
      where: {
        commentId: commentId,
      },
    });
    console.log('prisma rows likeless ', rows);

    return rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchCommentLikeById(id: number) {
  console.log('Comment PostId ==> ', id);

  try {
    const comments = await prisma.comment.findMany({
      where: {
        postId: id,
      },
      include: {
        author: true,
        likecomments: true,
        Likelesscomment: true,
        commentoncomments: true,
      },
      orderBy: {
        id: 'desc',
      },
    });
    console.log('prisma rows id comment result : ', comments);

    return comments.map((c) => ({
      id: c.id,
      title: c.title,
      content: c.content,
      postId: c.postId,

      authorId: c.authorId,
      author: c.author,

      commentor: c.author?.name ?? 'Anonymous',

      like: c.likecomments[0]?.likecount ?? 0,
      likless: c.Likelesscomment[0]?.likeless ?? 0,
      commentoncomments: c.commentoncomments ?? [],

      count: 0, // réponses imbriquées
    }));
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchCategories() {
  const result = await prisma.category.findMany({
    select: {
      id: true,
      name: true,
      _count: {
        select: { posts: true },
      },
    },
  });

  console.log('categorie --> ', result);
  return result;
}

export async function fetchPostByauthorId(id: number) {
  try {
    const rows = await prisma.post.findMany({
      where: {
        authorId: id,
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
    console.log('prisma rows id  ', rows);
    return rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchPostLimitsby(limit: number, offset: number) {
  try {
    const customers = await prisma.post.findMany({
      include: {
        author: true,
      },
      take: limit,
      skip: offset,
      orderBy: {
        id: 'asc',
      },
    });

    return customers;
  } catch (err) {
    console.error('Database Error limit post', err);
    throw new Error('Failed to fetch all customers with limit.');
  }
}

export async function fetchPostLimitsbyauthorId(
  limit: number,
  offset: number,
  id: number,
) {
  try {
    const customers = await prisma.post.findMany({
      where: {
        authorId: id,
      },
      include: {
        author: true,
        group: true,
      },
      take: limit,
      skip: offset,
      orderBy: {
        id: 'asc',
      },
    });

    return customers;
  } catch (err) {
    console.error('Database Error limit post', err);
    throw new Error('Failed to fetch all customers with limit.');
  }
}

export async function fetchPostCountby() {
  try {
    const CountCustomer = await prisma.post.count();

    console.log('prisma count post ', CountCustomer);
    return CountCustomer;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch count posts.');
  }
}

export async function fetchPostCountbyauthorId(id: number) {
  try {
    const CountCustomer = await prisma.post.count({
      where: {
        authorId: id,
      },
    });

    console.log('prisma count post ', CountCustomer);
    return CountCustomer;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function updatePost(data: {
  id: number;
  title: string;
  content: string;
}) {
  await prisma.post.update({
    where: { id: data.id },
    data: {
      title: data.title,
      content: data.content,
    },
  });
}

export async function CompletedeleteUser(userId: number) {
  try {
    // 1. supprimer ses posts
    await prisma.post.deleteMany({
      where: { authorId: userId },
    });
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }

  try {
    // 2. supprimer le user
    await prisma.user.delete({
      where: { id: userId },
    });
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function deleteUser(id: number) {
  await prisma.user.update({
    where: { id: id },
    data: {
      deletedAt: new Date(),
      isActive: false,
    },
  });
}

export async function reActiveUser(id: number) {
  await prisma.user.update({
    where: { id: id },
    data: {
      deletedAt: new Date(),
      isActive: true,
    },
  });
}

export async function UnPublishPost(id: number) {
  try {
    return await prisma.post.update({
      where: { id: id },
      data: {
        published: false,
      },
    });
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function PublishingPost(id: number) {
  try {
    return await prisma.post.update({
      where: { id: id },
      data: {
        published: true,
      },
    });
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchCustomerByName(email: string) {
  try {
    const rows = await prisma.user.findUnique({
      where: {
        email: email,
      },
    });
    console.log('prisma rows customers by email ', rows);
    return rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function deletePost(id: number) {
  try {
    const rows = await prisma.post.delete({
      where: { id: id },
    });

    console.log('The deleted post is: ', rows);

    return rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

// recherche d'une conversation entre deux utilisateurs
export async function findConversation(user1Id: number, user2Id: number) {
  return prisma.conversation.findFirst({
    where: {
      AND: [
        { participants: { some: { userId: user1Id } } },
        { participants: { some: { userId: user2Id } } },
      ],
    },
    include: {
      participants: true,
    },
  });
}

//creer un clé de conversation entre deux utilisateurs
export async function generateConversationKey(
  user1Id: number,
  user2Id: number,
) {
  return [user1Id, user2Id].sort().join('-');
}

// création d'une conversation entre deux utilisateurs
export async function createConversation(user1Id: number, user2Id: number) {
  const key = generateConversationKey(user1Id, user2Id);
  return prisma.conversation.create({
    data: {
      key: key.toString(),
      participants: {
        create: [{ userId: user1Id }, { userId: user2Id }],
      },
    },
    include: {
      participants: true,
    },
  });
}

// get or create conversation (recherche et création si inexistante) code erreur prisma :
//P2002	unique constraint
//P2025	record not found
//P2003	foreign key failed

/*
export  async function getOrCreateConversation(
  user1Id: number,
  user2Id: number
) {
  const key = [user1Id, user2Id].sort().join("-");

  try {
    return await prisma.conversation.create({
      data: {
        key,
        participants: {
          create: [
            { userId: user1Id },
            { userId: user2Id },
          ],
        },
      },
      include: {
        participants: true,
      },
    });
  } catch (error: any) {
    // 🔥 cas doublon
    if (error.code === "P2002") {
      const existing = await prisma.conversation.findUnique({
        where: { key },
     include: {
    participants: {
      include: {
        user: true, // 🔥 IMPORTANT
      },
    },
  },
     
      });

      if (!existing) {
        throw new Error("Conversation  not found");
      }

      return existing;
    }

    // 🔥 IMPORTANT
    throw error; // ❌ ne jamais laisser passer
  }
}
*/

export async function getOrCreateConversation(
  user1Id: number,
  user2Id: number,
) {
  const sortedIds = [user1Id, user2Id].sort((a, b) => a - b);

  console.log('sortedIds ', sortedIds);

  const conversations = await prisma.conversation.findMany({
    where: {
      participants: {
        some: {
          userId: { in: sortedIds },
        },
      },
    },
    include: {
      participants: true,
    },
  });

  const match = conversations.find((conv) => {
    const ids = conv.participants.map((p) => p.userId).sort((a, b) => a - b);

    return JSON.stringify(ids) === JSON.stringify(sortedIds);
  });

  if (match) return match;
  try {
    return prisma.conversation.create({
      data: {
        key: match ? match.key : sortedIds.join('-'),
        participants: {
          create: sortedIds.map((id) => ({
            userId: id,
          })),
        },
      },
      include: {
        participants: true,
      },
    });
  } catch (error: any) {
    if (error.code === 'P2002') {
      return prisma.conversation.findUnique({
        where: {
          key: sortedIds.join('-'),
        },
        include: {
          participants: true,
        },
      });
    }

    throw error;
  }
}

// envoi de message dans une conversation
export async function sendMessage(
  conversationId: number,
  senderId: number,
  content: string,
) {
  console.log('sendMessage conversationId ', conversationId);
  console.log('sendMessage senderId ', senderId);
  console.log('sendMessage content ', content);
  return prisma.message.create({
    data: {
      content: String(content),
      senderId: Number(senderId),
      conversationId: Number(conversationId),
    },
  });
}

//recuperer les conversation d'un utilisateur
export async function getUserConversations(userId: number) {
  return prisma.conversation.findMany({
    where: {
      participants: {
        some: { userId },
      },
    },
    include: {
      participants: {
        include: {
          user: true,
        },
      },
      messages: {
        orderBy: { createdAt: 'desc' },
        take: 1, // dernier message
      },
    },
  });
}
//recuperer tous les messages d'une conversation
export async function getMessages(conversationId: number) {
  return prisma.message.findMany({
    where: { conversationId },
    include: {
      sender: true,
    },
    orderBy: { createdAt: 'asc' },
  });
}
//marquer comme lu les messages d'une conversation pour un utilisateur
export async function readOk(conversationId: number, userId: number) {
  console.log('readOk conversationId ', conversationId);
  console.log('readOk userId ', userId);

  const result = await prisma.message.updateMany({
    where: {
      conversationId: Number(conversationId),
      senderId: { not: Number(userId) },
      isRead: false, // 🔥 IMPORTANT
    },
    data: {
      isRead: true,
    },
  });

  console.log('UPDATED COUNT:', result.count);

  return result;
}
//compter les messages non lus d'une conversation pour un utilisateur
export async function countUnreadMessages(
  conversationId: number,
  userId: number,
) {
  return prisma.message.count({
    where: {
      conversationId,
      senderId: { not: userId },
      isRead: false,
    },
  });
}

//trouver une conversation par son id
export async function findConversationById(conversationId: number) {
  return prisma.conversation.findUnique({
    where: { id: conversationId },
    include: {
      participants: {
        include: {
          user: true,
        },
      },
      messages: {
        orderBy: { createdAt: 'asc' },
      },
    },
  });
}

//trouver une conversation par son id
export async function findContacts(userId: number) {
  const key1 = `${userId}-`;
  const key2 = `-${userId}`;
  console.log('key1 ', key1);
  console.log('key2 ', key2);

  return prisma.conversation.findMany({
    where: {
      OR: [{ key: { startsWith: key1 } }, { key: { endsWith: key2 } }],
    },
    include: {
      participants: {
        include: {
          user: true,
        },
      },
      messages: {
        orderBy: { createdAt: 'asc' },
      },
    },
  });
}

//tous les messages non lu d'un utilisateur
export async function notRead(userId: number) {
  console.log('notRead  userId ', userId);

  if (userId) {
    try {
      const messages = await prisma.message.count({
        where: {
          conversation: {
            participants: {
              some: {
                userId: userId,
              },
            },
          },
          senderId: {
            not: userId,
          },
          isRead: false,
        },
      });

      console.log('--> COUNT from notRead:', messages);

      return messages;
    } catch (err) {
      console.error('Database Error:', err);
      throw new Error('Failed to fetch groups.');
    }
  } else {
    return null;
  }
}

export async function fetchMyGroups(id: number) {
  try {
    return await prisma.group.findMany({
      where: {
        ownerId: id,
      },

      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },

        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
                isActive: true,
              },
            },
          },
        },
      },
    });
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch groups.');
  }
}

export async function fetchAllGroups() {
  try {
    return await prisma.group.findMany({
      include: {
        owner: true,

        members: {
          include: {
            user: true,
          },
        },
      },
    });
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch groups.');
  }
}

export async function joinGroup(userId: number, groupId: number) {
  try {
    // éviter doublons
    const existing = await prisma.groupMember.findFirst({
      where: {
        userId,
        groupId,
      },
    });

    if (existing) {
      return {
        message: 'Already a member.',
      };
    }

    await prisma.groupMember.create({
      data: {
        userId,
        groupId,
      },
    });

    return {
      message: 'Successfully joined the group.',
    };
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to join group.');
  }
}

export async function updateGroup(
  id: number,
  name: string,
  description: string,
) {
  try {
    await prisma.group.update({
      where: { id: id },
      data: {
        name: name,
        description: description,
      },
    });
    return {
      message: 'Group Successfully updated.',
    };
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to update group.');
  }
}

export async function createGroup(
  accessCode: string,
  name: string,
  description: string,
  ownerId: number,
) {
  const hashedAccessCode = await bcrypt.hash(accessCode, 10);

  try {
    await prisma.group.create({
      data: {
        name,
        description,
        accessCode: hashedAccessCode,

        ownerId: Number(ownerId),

        members: {
          create: {
            userId: Number(ownerId),
            role: 'OWNER',
          },
        },
      },
    });

    return {
      message: 'Group Successfully created.',
    };
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to create group.');
  }
}

export async function fetchGroupByGroupId(id: number) {
  if (!id) {
    //throw new Error("Group ID is required.");
    return;
  }
  try {
    return await prisma.group.findMany({
      where: {
        id: id,
      },

      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },

        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch groups.');
  }
}

export async function fetchPostLikeByGroup(id: number) {
  try {
    const toGroup = await prisma.group.findMany({
      where: {
        id: id, // Remplacez par l'ID de votre groupe
      },
      include: {
        owner: true,

        members: {
          include: {
            user: true,
          },
        },

        posts: {
          include: {
            author: true,
            likes: true,
            likeless: true,
          },
        },
      },
      take: 10,
    });

    return toGroup;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchUniqueGroup(id: number) {
  try {
    const uniqueGroup = prisma.group.findUnique({
      where: {
        id: id,
      },

      include: {
        owner: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },

        members: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
        },
      },
    });
    console.log('uniqueGroup ', uniqueGroup);
    return uniqueGroup;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch groups.');
  }
}

export async function ActiveUserGroup(id: number) {
  console.log('ActiveUserGroup id ', id);
  try {
    const activated = await prisma.groupMember.update({
      where: { id: id },
      data: {
        isActive: true,
      },
    });

    return activated;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch groups.');
  }
}

export async function DisActiveUserGroup(id: number) {
  console.log('DisActiveUserGroup id ', id);
  try {
    const Disactivated = await prisma.groupMember.update({
      where: { id: id },
      data: {
        isActive: false,
      },
    });

    return Disactivated;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch groups.');
  }
}

export async function getSiteTitle() {
  try {
    const titre = await prisma.title.findUnique({
      where: {
        role: 'ADMIN', // Assuming you have a single title record with ID 1
      },
    });

    return titre?.title || 'Default Title'; // Return the title or a default value
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch site title.');
  }
}

export async function siteTitle() {
  try {
    const titre = await prisma.title.findFirst({
      where: {
        role: 'ADMIN', // Assuming you have a single title record with ID 1
      },
    });
    console.log('---> titre ', titre);
    return titre?.title || 'Default Title'; // Return the title or a default value
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch site title.');
  }
}

export async function getMenufindAll() {
  try {
    const titreData = await prisma.menuTitle.findMany();

    return titreData;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch site title.');
  }
}

export async function getMenubyId(id: number) {
  try {
    const titreData = await prisma.menuTitle.findUnique({
      where: {
        id: id,
      },
    });

    return titreData;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch site title.');
  }
}

export async function updateMenu(
  id: number,
  name: string,
  link: string,
  icon?: string,
) {
  try {
    const updatedMenu = await prisma.menuTitle.update({
      where: { id: id },
      data: {
        name: name,
        link: link,
        icon: icon,
      },
    });
    return updatedMenu;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to update menu.');
  }
}

export async function createMenuEntry(
  name: string,
  link: string,
  icon?: string,
) {
  try {
    const createdMenu = await prisma.menuTitle.create({
      data: {
        name: name,
        link: link,
        icon: icon,
      },
    });
    return createdMenu;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to update menu.');
  }
}

export async function updatePassword(id: number, password: string) {
  const hashedPassword = await bcrypt.hash(password, 10);
  try {
    await prisma.user.update({
      // Changed from 'post' to 'user'
      where: { id: id },
      data: {
        password: hashedPassword,
      },
    });
    return true;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to update password.');
  }
}

export async function updateMail(id: number, email: string) {
  try {
    await prisma.user.update({
      // Changed from 'post' to 'user'
      where: { id: id },
      data: {
        email: email,
      },
    });
    return true;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to update password.');
  }
}

export async function addQuestion(
  id: number,
  question: string,
  answer: string,
) {
  try {
    await prisma.question.create({
      // Changed from 'post' to 'user'

      data: {
        userId: id,
        question: question,
        answer: answer,
      },
    });
    return true;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to update password.');
  }
}

export async function selectQuestionById(userId: number) {
  try {
    const questionData = await prisma.question.findFirst({
      where: { userId: userId },
    });

    return questionData;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch site title.');
  }
}

export async function updateQuestionById(
  userId: number,
  question: string,
  answer: string,
) {
  try {
    const questionData = await prisma.question.updateMany({
      where: { userId: userId },
      data: {
        question: question,
        answer: answer,
      },
    });
    return questionData;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to update password.');
  }
}

export async function fetchUserByMail(email: string) {
  try {
    const rows = await prisma.user.findFirst({
      where: { email: email },
      include: {
        question: true,
      },
    });
    console.log('prisma rows id  ', rows);
    return rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchUserQuestion(id: number) {
  try {
    const rows = await prisma.user.findFirst({
      where: { id: id },
      include: {
        question: true,
      },
    });
    console.log('prisma rows id  ', rows);
    return rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function fetchUser(id: number) {
  try {
    const rows = await prisma.user.findFirst({
      where: { id: id },
      include: {
        question: true,
      },
    });
    console.log('prisma rows id  ', rows);
    return rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch all customers.');
  }
}

export async function completeProfil(userId: number, values: any) {
  console.log('value completeProfil : ', values);

  try {
    const row = await prisma.info.findFirst({
      where: { userId },
    });

    if (row) {
      throw new Error('Cannot overwrite profil');
    }

    const rows = await prisma.info.create({
      data: {
        userId: userId,
        ...values,
      },
    });
    console.log('prisma complete profil Ok :  ', rows);
    return rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to update password.');
  }
}

export async function updateProfil(userId: number, values: any) {
  try {
    const row = await prisma.info.findFirst({
      where: { userId },
    });

    if (!row) {
      throw new Error('Profile not found.');
    }

    return await prisma.info.update({
      where: { id: row.id },
      data: values,
    });
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to update profile.');
  }
}

export async function fetchUserProfil(id: number) {
  try {
    const rows = await prisma.info.findFirst({
      where: { userId: id },
      include: {
        user: true,
      },
    });
    console.log('prisma rows id fetchUserProfil ', rows);
    return rows;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch fetchUserProfil.');
  }
}

export async function verifiedProfil(id: number) {
  try {
    const row = await prisma.user.update({
      where: { id: id },
      data: {
        verified: true,
      },
    });
    return row;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch fetchUserProfil.');
  }
}

//home
export async function userPost() {
  try {
    const topUsers = await prisma.post.groupBy({
      by: ['authorId'],
      where: {
        groupId: null,
        published: true,
      },
      _count: {
        authorId: true,
      },
      orderBy: {
        _count: {
          authorId: 'desc',
        },
      },
      take: 10,
    });

    const users = await prisma.user.findMany({
      where: {
        id: {
          in: topUsers.map((u) => u.authorId),
        },
      },
    });

    const usersMap = new Map(users.map((user) => [user.id, user]));

    const result = topUsers.map((top) => ({
      ...usersMap.get(top.authorId),
      postCount: top._count.authorId,
    }));
    //console.log('--->result' , result)
    return result;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch fetchUserProfil.');
  }
}

//home
export async function lastCategories() {
  try {
    const posts = await prisma.post.findMany({
      where: {
        groupId: null,
        published: true,
      },
      include: {
        categories: {
          include: {
            category: true,
          },
        },
        author: true, // <-- ici
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: 5,
    });

    return posts;
  } catch (err) {
    console.error('Database Error:', err);
    throw new Error('Failed to fetch posts.');
  }
}
