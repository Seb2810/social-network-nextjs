import { $Enums, Prisma } from '@prisma/client';
import { z } from 'zod';
// This file contains type definitions for your data.
// It describes the shape of the data, and what data type each property should accept.
// For simplicity of teaching, we're manually defining these types.
// However, these types are generated automatically if you're using an ORM such as Prisma.
export type User = {
  id: number; // 👍 OK
  name: string;
  email: string;
  password: string;
};

export type UserData = {
  id: number;
  name: string;
  image: Uint8Array<ArrayBufferLike> | null;
  role: $Enums.Role;
  email: string;
  password: string | null;
  deletedAt: Date | null;
  isActive: boolean;
  verified: boolean;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  image_url: string;
};

export type FormData = {
  id: string;
  title: string;
  content: string;
  category: string;
  author: string;
};

export const FormSchema = z.object({
  title: z.string().trim().min(1, { message: 'Name field is required' }),
  content: z.string().trim().min(1, { message: 'content field is required' }),
  category: z.string().trim().min(1, { message: 'category field is required' }),
  author: z.string().trim().min(1, { message: 'author field is category' }),
});

export type IFormInput = z.infer<typeof FormSchema>;

export const FormArticleSchema = z.object({
  title: z.string().trim().min(1, { message: 'Name field is required' }),
  content: z.string().trim().min(1, { message: 'content field is required' }),
  category: z.string().trim().min(1, { message: 'category field is required' }),
});

export type IArticleInput = z.infer<typeof FormArticleSchema>;

export const UpdaterticleSchema = z.object({
  title: z.string().trim().min(1, { message: 'Name field is required' }),
  content: z.string().trim().min(1, { message: 'content field is required' }),
});

export type IUpdateInput = z.infer<typeof UpdaterticleSchema>;

export type SessionPayload = {
  userId: string;
  expiresAt?: Date;
};

//post + authors
export type PostAuthors = {
  title: string;
  content: string | null;
  id: number;
  published: boolean;
  image: Uint8Array<ArrayBufferLike>;
  authorId: number;
  author: UserData;
  groupId?: number | null;
  group?: {
    name: string;
    id: number;
    image: Uint8Array<ArrayBufferLike>;
  } | null;
};

export type Post = {
  id: number;
  title: string;
  content?: string;
  published: boolean;
  authorId: number;
};

type PostFromDB = {
  id: string;
  author: {
    name: string;
    id: number;
    email: string;
    password: string;
    image: string;
    deletedAt: Date | null;
    isActive: boolean;
  };
  categories: {
    category: {
      name: string;
      id: number;
    };
    postId: number;
    categoryId: number;
    assignedAt: Date;
    assignedBy: string;
  }[];
  title: string;
  content: string | null;
  published: boolean;
  authorId: number;
};

// 🔥 on enlève "id"
export type PostWithoutId = Omit<PostFromDB, 'id'>;

export type PostUnique = {
  id: number;
  title: string;
  content?: string;
  //published :boolean ;
  authorId: number;
  category: Category;
  author: UserData;
};

export type Category = {
  id: number;
  name: string;
};

//👉 Ce type correspond exactement à ce que Prisma renvoie.
export type PostWithRelations = Prisma.PostGetPayload<{
  include: {
    author: true;
    categories: {
      include: {
        category: true;
      };
    };
  };
}>;

export type CategoriesOnPosts = {
  postId: number;
  categoryId: number;
  assignedAt: Date;
  assignedBy: string;
};

export type CommentOnComment = {
  id: number;
  commentor: string;
  title: string;
  content: string;
  published: Date;
  comment: Comment;
  commentId: number;
};

export type Comment = {
  id?: number;
  //commentor : string;
  title: string;
  content: string;
  author: UserData;
  postId?: number;
  published?: Date;
  commentoncomments?: CommentOnComment[];
  likecomments: Likecomments[];
  likelesscomments: Likelesscomments[];
};

export type CommentTo = {
  id?: number;
  commentor: string;
  title: string;
  content: string;
  count: number;
  //postId?   : number;
  //published? :Date;
};

export type CommentToPost = {
  id: number;
  commentor: string;
  content: string;
  title: string;
  postId: number;
  count: number;
  like: number;
  likless: number;
};

export type onComment = {
  id?: number;
  commentor: string;
  title: string;
  content: string;
  //commentId?   : number;
  //published? :Date;
};

export const commentSchemaServer = z.object({
  userId: z.string().min(1, { message: 'id field is required' }),
  id: z.string().min(1, { message: 'id field is required' }),
  title: z.string().trim().min(1, { message: 'Name field is required' }),
  content: z.string().trim().min(1, { message: 'content field is required' }),
});

export type commentSchemaServerInput = z.infer<typeof commentSchemaServer>;

export type ActionComment = {
  fields?: {
    id: string;
    userId: string;
    title: string;
    content: string;
  };
  errors?: {
    id?: string[];
    title?: string[];
    content?: string[];
    userId?: string[];
  };
  success?: boolean;
  message?: string;
  submiterror?: boolean;
};

export const commentSchema = z.object({
  //  id:z.string().min(1, { message: "id field is required" }),
  title: z.string().trim().min(1, { message: 'Name field is required' }),
  content: z.string().trim().min(1, { message: 'content field is required' }),
});

export type commentInput = z.infer<typeof commentSchema>;

export type CommentUnique = {
  id: number;
  title: string;
  // userId: string;
  content?: string;
  //published :boolean;
  // commentId :number;
  comment: Comment[];
};

export type onActionComment = {
  fields?: {
    id: string;
    userId: string;
    title: string;
    content: string;
  };
  errors?: {
    id: string[];
    title?: string[];
    content?: string[];
    userId: string[];
  };
  success?: boolean;
  submiterror?: boolean;
};
export const onCommentFormSchema = z.object({
  title: z.string().trim().min(1),
  content: z.string().trim().min(1),
});

export type onCommentFormSchemaInput = z.infer<typeof onCommentFormSchema>;

export type onActionOnComment = {
  fields?: {
    commentId: string;
    postId: string;
    title: string;
    content: string;
  };
  errors?: {
    commentId?: string[];
    title?: string[];
    content?: string[];
    postId?: string[];
  };
  success?: boolean;
  submiterror?: boolean;
};

export const onCommentSchema = z.object({
  commentId: z.string().min(1, { message: 'id field is required' }),
  postId: z.string().min(1, { message: 'postId field is required' }),
  title: z.string().trim().min(1, { message: 'Name field is required' }),
  content: z.string().trim().min(1, { message: 'content field is required' }),
  //  commentor : z.string().trim().min(1, { message: "author field is category" }),
});

export type onCommentSchemaInput = z.infer<typeof onCommentSchema>;

export type GroupFormProps = {
  title?: string;
  description?: string;
  accessCode?: string;
};

export const FormGroupSchema = z.object({
  title: z.string().trim().min(1, { message: 'Name field is required' }),
  description: z
    .string()
    .trim()
    .min(20, { message: 'content field is required 20 characters' }),
  accessCode: z
    .string()
    .trim()
    .min(10, { message: 'access code field is required 10 characters' }),
});

export type IGroupInput = z.infer<typeof FormGroupSchema>;

export type Likes = {
  id?: number;
  likecount: number;
  postId: number;
};

export type Likeless = {
  id?: number;
  likeless: number;
  postId: number;
};

export type Likecomments = {
  id: number;
  likecount: number;
  commentId?: number;
};

export type Likelesscomments = {
  id: number;
  likeless: number;
  commentId?: number;
};

export interface Options {
  user: UserOptions;
  expires: string;
}

export interface UserOptions {
  name: string;
  email: string;
  id: string;
}

export type ActionState = {
  fields?: {
    id?: number;
    title?: string;
    content?: string;
    commentor?: string;
  };
  errors?: {
    id?: string[];
    title?: string[];
    content?: string[];
    commentor?: string[];
  };
  success?: boolean;
  submiterror?: boolean;
};

export type ValidFieldNames = 'title' | 'content' | 'author' | 'category';

export const siteTitleSchema = z.object({
  title: z.string().trim().min(1, { message: 'Name field is required' }),
});

export type OnsiteTitleSchemaInput = z.infer<typeof siteTitleSchema>;

export const siteMenuSchema = z.object({
  name: z.string().trim().min(1, { message: 'Name field is required' }),
  link: z.string().trim().min(1, { message: 'Link field is required' }),
  icon: z.string().trim().min(1, { message: 'Icon field is required' }),
});

export type OnsiteMenuSchemaInput = z.infer<typeof siteMenuSchema>;

export const ModifyPasswordSchema = z.object({
  oldPassword: z
    .string()
    .min(7, 'Password must not be lesser than 3 characters')
    .max(16, 'Old password must not be greater than 16 characters')
    .regex(/[a-zA-Z]/, 'Contain at least one letter.')
    .regex(/[0-9]/, 'Contain at least one number.')
    .regex(/[^a-zA-Z0-9]/, 'Contain at least one special character.'),
  password: z
    .string()
    .min(7, 'Password must not be lesser than 3 characters')
    .max(16, 'Password must not be greater than 16 characters')
    .regex(/[a-zA-Z]/, 'Contain at least one letter.')
    .regex(/[0-9]/, 'Contain at least one number.')
    .regex(/[^a-zA-Z0-9]/, 'Contain at least one special character.'),
});

export type ModifyPasswordSchemaInput = z.infer<typeof ModifyPasswordSchema>;

export type ModifyPasswordActionState = {
  fields?: {
    oldPassword?: string;
    password?: string;
  };
  errors?: {
    oldPassword?: string[];
    password?: string[];
  };
  success?: boolean;
  submiterror?: boolean;
  message?: string[];
};

export const renewPswdSchema = z.object({
  email: z.string().email('Invalid email. Email must be a valid email address'),

  question: z.string().min(1, 'la reponse contient au moins 1 caractere'),
});

export const questionEmailSchema = z.object({
  question: z.string(),

  answer: z.string(),
});

export const modifEmailSchema = z.object({
  oldEmail: z.string().email('Invalid new email'),
  email: z.string().email('Invalid new email'),
});

export const renewEmailSchema = z.object({
  email: z.string().email('Invalid new email'),
});

// schema du second formulaire
export const securityQuestionSchema = z.object({
  question: z.string().min(1, 'Réponse obligatoire'),
});

// schema du second formulaire complete profile
export const questionSchema = z.object({
  question: z.string().min(1, 'Réponse obligatoire'),
});
export type questionSchemaInput = z.infer<typeof questionSchema>;

export const checkProfilSchema = z.object({
  civility: z.string().min(1, 'la reponse contient au moins 1 caractere'),

  name: z.string().min(1, 'la reponse contient au moins 1 caractere'),

  surname: z.string().min(1, 'la reponse contient au moins 1 caractere'),

  numero: z.string().min(1, 'la reponse contient au moins 1 caractere'),

  street: z.string().min(1, 'la reponse contient au moins 1 caractere'),

  town: z.string().min(2, 'la reponse contient au moins 2 caracteres'),

  zipCode: z.string().min(5, 'la reponse contient au moins 5 caracteres'),

  age: z.string().min(2, 'la reponse contient au moins 2 caracteres'),

  interest: z
    .string()
    .min(1, "Veuillez saisir au moins un centre d'intérêt")
    .transform(
      (value) =>
        value
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean),
      //equivaut à .filter(item => item.length > 0)
      //Le .filter(Boolean) sert à supprimer les éléments vides du tableau.
    ),
});
