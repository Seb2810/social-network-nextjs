'use client';

import { useActionState, useEffect, useState } from 'react';

import { EditPostAction } from './action';
import TinyEditorField from '@/src/app/components/TinyEditorField';
import { showToast } from 'nextjs-toast-notify';

export default function EditPostForm({
  article,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}: any) {
  const [title, setTitle] = useState(article.title);
  const [content, setContent] = useState(article.content);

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
    <div className="bg-transparent shadow-none rounded-xl mx-auto p-6 w-full md:w-1/2">
      <h1 className="text-xl font-bold text-gray-800 max-w-sm mx-auto tracking-tight mb-4">
        Update article: {article?.title}
      </h1>

      <p className="mt-1 font-normal text-gray-600  max-w-sm mx-auto tracking-tight mb-6">
        From :{article?.author?.name}
      </p>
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
        </div>

        <button
          type="submit"
          className="text-white bg-blue-500 box-border border border-transparent hover:bg-blue-700 focus:ring-4 focus:ring-blue-300 shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
