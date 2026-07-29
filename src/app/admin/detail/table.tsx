import Link from 'next/link';
//import { lusitana } from './../../ui/fonts';
import { PostAuthors } from '@/src/app/datas/definitions';
import DeletePostButton from '../../components/deletepost-button';
import SafeHtml from './helper';
import Image from 'next/image';

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function truncate(text: string, maxLength: number) {
  if (!text) return '';
  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
}

function truncateHtml(html: string, maxLength: number) {
  if (!html) return '';
  const text = html.replace(/<[^>]*>/g, '');

  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
}

export default async function PostTable({
  articles,
  limit,
  offset,
  id,
}: {
  articles: PostAuthors[];
  limit: number;
  offset: number;
  id: string;
  // published: boolean;
}) {
  console.log('articles ', articles);
  console.log(limit, ', offset ', offset);
  console.log('Auteur ID : ', id);
  return (
    <div className="w-full">
      <h1 className="mb-8 tracking-tight font-semibold text-2xl md:text-4xl lg:ml-20 ml-8 mt-5">
        📝Articles
      </h1>

      <div className="mt-6 flow-root">
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full align-middle">
            <div className="overflow-hidden rounded-md bg-gray-50 p-2 md:pt-0">
              <div className="md:hidden">
                {articles?.map((article) => (
                  <div
                    key={article.id}
                    className="mb-2 w-full rounded-md bg-white p-4"
                  >
                    <div className="flex items-center justify-between border-b pb-4">
                      <div className="mb-2 flex flex-col  gap-2">
                        <div className="text-md font-semibold text-gray-900">
                          <Link
                            href={`/onepost/${article.id}`}
                            title="Voir l'article complet"
                          >
                            {truncateHtml(article.title, 15)}
                          </Link>
                        </div>
                        <br />
                        <div className="text-sm text-gray-500">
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

                              {/* Online dot */}
                            </div>
                          )}

                          <Link
                            href={`/admin/adminusers/${article.author.id}`}
                            title="Voir les articles de cet auteur"
                          >
                            🔎{article.author.name}
                          </Link>
                        </div>

                        <div className="text-sm text-gray-500">
                          <SafeHtml html={truncateHtml(article.content, 355)} />
                        </div>
                        <div className="whitespace-nowrap bg-white px-4 py-5 text-sm">
                          Published: {article.published ? '✅ Yes' : '❌ No'}
                        </div>

                        <div
                          className=" mb-5 ml-5 p-3 font-semibold 
                             box-border w-100%"
                        >
                          <Link href={`/admin/edit/${article.id}`}>
                            ✏️ Edit
                          </Link>
                          <DeletePostButton id={Number(article.id)} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <table className="table-fixed hidden min-w-full rounded-md text-gray-900 md:table">
                <thead className="rounded-md bg-gray-50 text-left text-sm font-normal">
                  <tr>
                    <th
                      scope="col"
                      className="px-4 py-5 font-medium text-gray-700 sm:pl-6"
                    >
                      <b> Title</b>
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-5 pl-6 text-gray-700  font-medium"
                    >
                      <b> Content</b>
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-5 text-gray-700  font-medium"
                    >
                      <b>Author </b>
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-5 text-gray-700  font-medium"
                    >
                      <b>Published</b>
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-5 text-gray-700  font-medium"
                    >
                      <b>Edit</b>
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-5 text-gray-700  font-medium"
                    >
                      <b>Delete</b>
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-200 text-gray-900">
                  {articles.map((article, i) => (
                    <tr key={i} className="group">
                      <td className="whitespace-nowrap bg-white  px-4 py-5 text-sm">
                        <div className="w-12 lg:w-24 px-3 pr-3 h-auto text-bold tracking-wide text-gray-900">
                          <Link
                            href={`/onepost/${article.id}`}
                            title="Voir l'article complet"
                          >
                            <b>{truncateHtml(article.title, 15)}</b>
                          </Link>
                        </div>
                      </td>
                      <td className="h-autowhitespace-nowrap bg-white px-4 py-5 text-sm">
                        <div className="w-40 lg:w-96 h-auto pl-6">
                          {' '}
                          <SafeHtml
                            html={truncateHtml(article.content, 355)}
                          />{' '}
                        </div>
                      </td>
                      <td className="whitespace-nowrap bg-white px-4 py-5 text-sm">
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

                            {/* Online dot */}
                          </div>
                        )}

                        <Link
                          href={`/admin/adminusers/${article.author.id}`}
                          title="Voir les articles de cet auteur"
                        >
                          🔎{article.author.name}
                        </Link>
                      </td>
                      <td className="whitespace-nowrap bg-white px-4 py-5 text-sm">
                        {article.published ? '✅ Yes' : '❌ No'}
                      </td>
                      <td>
                        <Link href={`/admin/edit/${article.id}`}>✏️ Edit</Link>
                      </td>
                      <td>
                        <DeletePostButton id={Number(article.id)} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
