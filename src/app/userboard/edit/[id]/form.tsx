/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';
import Image from 'next/image';
import { useActionState, useEffect, useState } from 'react';
//import { updatePost } from '@/src/app/datas/data';
import TinyEditorField from '@/src/app/components/TinyEditorField';
import { EditPostAction } from './action';
import { showToast } from 'nextjs-toast-notify';
export default function EditPostForm({ article }: any) {
  const [title, setTitle] = useState(article.title);
  const [content, setContent] = useState(article.content);

  //state est automatiquement typé depuis le return de EditPostAction.
  //   success: false,
  //   message: '',

  //const [state, formAction] = useActionState(EditPostAction, null);

  const [state, formAction] = useActionState(EditPostAction, {
    success: false,
    message: '',
  });

  console.log('🎉state ', state);

  useEffect(() => {
    if (!state?.message) return;

    if (state.success) {
      showToast.success(state.message, {
        duration: 4000,
        position: 'top-right',
      });
    } else {
      showToast.error(state.message, {
        duration: 4000,
        position: 'top-right',
      });
    }
  }, [state]);

  return (
    <div className="bg-transparent flex flex-col items-center text-center shadow-none rounded-xl p-6 w-full">
      <div className="flex items-center border-b pb-4">
        {article?.group?.image ? (
          <Image
            src={`/api/group-image/${String(article.group.id)}`}
            alt="Group Image"
            width={300}
            height={300}
            className="rounded-full object-cover"
          />
        ) : (
          <div className="bg-gray-200 border-2 border-dashed rounded-xl w-24 h-24 flex items-center justify-center">
            No Image
          </div>
        )}
      </div>
      {article?.group?.name ? (
        <div className="mt-2 text-4xl font-semibold">
          {' '}
          {article.group.name}{' '}
        </div>
      ) : (
        <div className="mt-2 text-4xl font-semibold"> Public </div>
      )}

      <div className="bg-transparent shadow-none rounded-xl mx-auto p-6 w-full md:w-1/2">
        <h1 className="text-xl font-bold text-gray-800 max-w-sm mx-auto tracking-tight mb-4">
          Update article:{' '}
          <span className="text-blue-500">{article?.title}</span>
        </h1>
        <div className="mt-1 font-normal text-gray-600 tracking-tight mb-6">
          <div className="flex items-center justify-center gap-2 text-gray-900 font-semibold">
            {article?.author?.image ? (
              <Image
                src={`/api/avatar/${article.authorId}`}
                alt="avatar"
                width={40}
                height={40}
                className="rounded-full object-cover"
              />
            ) : (
              <div className="relative flex-shrink-0">
                <div className="w-10 h-10 bg-gray-300 rounded-full" />
              </div>
            )}

            <span>From : {article?.author?.name}</span>
          </div>
        </div>
        <form action={formAction} className="max-w-sm mx-auto">
          <input type="hidden" name="id" value={article.id} />

          <input type="hidden" name="title" value={title} />

          <input type="hidden" name="content" value={content} />
          <div className="mb-5">
            <label
              htmlFor="title"
              className="block mb-2.5 text-lg font-medium text-heading"
            >
              Article title
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              type="text"
              id="title"
              className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full px-3 py-2.5 shadow-xs placeholder:text-body"
              required
            />

            {state?.errors?.title && (
              <p className="text-red-500 text-sm mt-1">
                {state.errors.title[0]}
              </p>
            )}
          </div>

          <div className="mb-5">
            <label
              htmlFor="content"
              className="block mb-2.5 text-lg font-medium text-heading"
            >
              Article content
            </label>
            <TinyEditorField
              value={content}
              onChange={(value) => setContent(value)}
              error={false}
            />

            {state?.errors?.content && (
              <p className="text-red-500 text-sm mt-1">
                {state.errors.content[0]}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="text-white bg-blue-500 box-border border border-transparent hover:bg-blue-700 focus:ring-4
       focus:ring-blue-300 shadow-xsfont-medium leading-5 rounded-base text-sm px-4 py-2.5 
       focus:outline-none"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
